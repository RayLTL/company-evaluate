import React from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import SquarePage from '@/pages/SquarePage'
import ReportPage from '@/pages/ReportPage'
import CompanyPage from '@/pages/CompanyPage'

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<SquarePage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/company/:name" element={<CompanyPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
