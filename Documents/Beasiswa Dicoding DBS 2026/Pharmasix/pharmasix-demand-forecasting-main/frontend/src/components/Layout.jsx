import Sidebar from './Sidebar'
import Topbar  from './Topbar'
import Footer  from './Footer'

export default function Layout({ title, children }) {
  return (
    <div className="flex min-h-screen bg-gray-950">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col min-h-screen">
        <Topbar title={title} />
        <main className="flex-1 p-6">{children}</main>
        <Footer />
      </div>
    </div>
  )
}