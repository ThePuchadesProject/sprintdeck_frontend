import Logo from "@/components/Logo";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
export default function AuthLayout() {
  return (
    <>
      <div className="bg-emerald-950 min-h-screen">
        <div className="py-10 lg:py-20 mx-auto w-full max-w-[450px] px-5 sm:px-0">
          <Logo />
          <div className="mt-10">
            <Outlet />
          </div>
        </div>
      </div>

      <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
    </>
  );
}
