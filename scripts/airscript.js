/**
 * WPS AirScript - 公司避雷指南 API
 *
 * 使用说明：
 * 1. 复制此脚本，粘贴到多维表 "公司避雷指南" 的 AirScript 编辑器中
 * 2. 获取脚本令牌：多维表 → 管理脚本 → 脚本令牌
 * 3. 获取 Webhook 链接：脚本右键 → 复制 WebHook 链接
 * 4. 将令牌和链接填入前端 .env 文件
 *
 * AirScript API 限制：
 * - 仅支持同步脚本（不支持 async/await）
 * - 参数通过 Context.argv.b 传入：b[0] = action, b[1] = params JSON 字符串
 * - 返回值通过 return 语句返回
 *
 * 外部调用格式：
 * POST {WEBHOOK_URL}
 * Header: AirScript-Token: {TOKEN}
 * Body: {"Context":{"argv":{"b":["actionName", "{\"key\":\"value\"}"]}}}
 * 返回: {"data":{"result": { return的值 } }}
 */

// ============ 配置 ============
var TABLE_WARNINGS = "数据表";

// ============ 辅助函数 ============

function getTableId(tableName) {
  var sheets = Application.Sheet.GetSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].name === tableName) return sheets[i].id;
  }
  throw new Error("Table not found: " + tableName);
}

function getAllRecords(sheetId) {
  var offset = null, allRecords = [];
  do {
    var response = Application.Record.GetRecords({
      SheetId: sheetId, PageSize: 1000, Offset: offset
    });
    if (!response || !response.records) break;
    for (var i = 0; i < response.records.length; i++) {
      allRecords.push(response.records[i]);
    }
    offset = response.offset;
  } while (offset);
  return allRecords;
}

function normalizeDate(d) {
  if (!d) return "";
  return String(d).replace(/\//g, "-");
}

function successResponse(data, message) {
  return { success: true, data: data, message: message || "success" };
}

function errorResponse(message, code) {
  return { success: false, error: message || "Internal error", code: code || 500 };
}

/**
 * 解析附件字段为数组
 * 多维表附件字段可能是字符串（JSON）或 undefined
 */
function parseAttachments(fieldValue) {
  if (!fieldValue) return [];
  if (typeof fieldValue === "string") {
    try { return JSON.parse(fieldValue); } catch (e) { return []; }
  }
  if (Array.isArray(fieldValue)) return fieldValue;
  return [];
}

// ============ API Handlers ============

/**
 * 查询避雷列表（带筛选和排序）
 * params: { keyword, industry, warningType, city, sortBy }
 */
function handleGetList(params) {
  var sheetId = getTableId(TABLE_WARNINGS);
  var records = getAllRecords(sheetId);
  var result = [];

  for (var i = 0; i < records.length; i++) {
    var fields = records[i].fields || {};
    var companyName = fields["公司名称"] || "";
    var industry = fields["行业"] || "";
    var warningTypes = fields["雷点类型"] || [];
    var city = fields["城市地区"] || "";
    var incidentDate = normalizeDate(fields["发生时间"] || "");
    var createdAt = normalizeDate(fields["创建时间"] || "");

    // 筛选
    if (params.keyword) {
      var kw = params.keyword.toLowerCase();
      if (companyName.toLowerCase().indexOf(kw) === -1 &&
          (fields["避雷描述"] || "").toLowerCase().indexOf(kw) === -1) continue;
    }
    if (params.industry && industry !== params.industry) continue;
    if (params.warningType) {
      var types = Array.isArray(warningTypes) ? warningTypes : [warningTypes];
      if (types.indexOf(params.warningType) === -1) continue;
    }
    if (params.city && city !== params.city) continue;

    result.push({
      id: records[i].id,
      companyName: companyName,
      industry: industry,
      warningTypes: Array.isArray(warningTypes) ? warningTypes : (warningTypes ? [warningTypes] : []),
      description: fields["避雷描述"] || "",
      attachments: parseAttachments(fields["截图证据"]),
      city: city,
      department: fields["部门岗位"] || "",
      incidentDate: incidentDate,
      author: fields["提交者昵称"] || "",
      likes: Number(fields["点赞数"]) || 0,
      createdAt: createdAt
    });
  }

  // 排序
  if (params.sortBy === "popular") {
    result.sort(function(a, b) { return b.likes - a.likes; });
  } else {
    result.sort(function(a, b) { return b.createdAt.localeCompare(a.createdAt); });
  }

  return successResponse({ records: result, pageToken: "" }, "OK, " + result.length + " records");
}

/**
 * 新增避雷报告
 * params: { companyName, industry, warningTypes, description, city, department, incidentDate, author }
 */
function handleAddRecord(params) {
  var sheetId = getTableId(TABLE_WARNINGS);

  var fields = {
    "公司名称": params.companyName || "",
    "行业": params.industry || "",
    "雷点类型": params.warningTypes || [],
    "避雷描述": params.description || "",
    "城市地区": params.city || "",
    "部门岗位": params.department || "",
    "发生时间": params.incidentDate || "",
    "提交者昵称": params.author || "匿名",
    "点赞数": 0,
    "创建时间": new Date().toISOString().slice(0, 10)
  };

  var response = Application.Record.CreateRecords({
    SheetId: sheetId,
    Records: [{ fields: fields }]
  });

  // CreateRecords 返回数组，response[0] 包含新记录
  var created = Array.isArray(response) ? response[0] : response;
  if (created && created.id) {
    return successResponse({ id: created.id }, "Report submitted");
  }
  return errorResponse("Failed to add record", 500);
}

/**
 * 点赞
 * params: { recordId }
 */
function handleLikeRecord(params) {
  if (!params.recordId) return errorResponse("Missing recordId", 400);

  var sheetId = getTableId(TABLE_WARNINGS);

  // 获取当前记录
  var response = Application.Record.GetRecord({
    SheetId: sheetId,
    RecordId: params.recordId
  });

  if (!response || !response.record) {
    return errorResponse("Record not found", 404);
  }

  var currentLikes = Number(response.record.fields["点赞数"]) || 0;
  var newLikes = currentLikes + 1;

  // 更新点赞数
  Application.Record.UpdateRecords({
    SheetId: sheetId,
    Records: [{ id: params.recordId, fields: { "点赞数": newLikes } }]
  });

  return successResponse({ likes: newLikes }, "Liked");
}

// ============ 主入口 ============

function main() {
  var argvB = (Context && Context.argv && Context.argv.b) ? Context.argv.b : [];
  var action = argvB.length > 0 ? argvB[0] : "";
  var paramsStr = argvB.length > 1 ? argvB[1] : "{}";
  var params = {};
  try { params = JSON.parse(paramsStr); } catch (e) { params = {}; }

  switch (action) {
    case "getList":      return handleGetList(params);
    case "addRecord":    return handleAddRecord(params);
    case "likeRecord":   return handleLikeRecord(params);
    case "ping":         return successResponse("pong", "Service OK");
    default:             return errorResponse("Unknown action: " + action, 400);
  }
}

return main();
