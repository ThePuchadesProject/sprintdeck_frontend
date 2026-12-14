import { Link, Navigate, Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";
import Logo from "@/components/Logo";
import NavMenu from "@/components/NavMenu";
import { useAuth } from "@/hooks/useAuth";

export default function AppLayout() {
  const { data, isError, isLoading } = useAuth();

  if (isLoading) return "Loading...";

  if (isError) {
    return <Navigate to="/auth/login" />;
  }

  if (data)
    return (
      <div className="min-h-screen flex flex-col">
        <header className="bg-zinc-900 py-5">
          <div className="max-w-screen-2xl mx-auto px-5 flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="w-64">
              <Link to="/">
                <Logo />
              </Link>
            </div>

            <NavMenu name={data.name} />
          </div>
        </header>

        <section className="flex-1 w-full max-w-screen-2xl mx-auto mt-6 sm:mt-10 p-5">
          <Outlet />
        </section>

        <footer className="py-5 border-t border-gray-200/70">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} SprintDeck - The Puchades Project. All
            rights reserved
          </p>
        </footer>

        <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
      </div>
    );
}
