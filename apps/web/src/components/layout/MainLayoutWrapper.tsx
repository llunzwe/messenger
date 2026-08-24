import { Outlet } from "react-router-dom"
import { MainLayout } from "./MainLayout"

export function MainLayoutWrapper() {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  )
}
