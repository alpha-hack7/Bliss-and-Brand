import { lazy } from "react";
import PublicRoute from "../components/Dashboard/public_route";
import { Choose_Role, Enter_User_Info } from "../pages/basic/signup";
const Industries = lazy(() => import("../pages/basic/industries"));
const Home = lazy(() => import("../pages/basic/home"));
const About = lazy(() => import("../pages/basic/about"));
const Contact = lazy(() => import("../pages/basic/contact"));

const Login = lazy(() => import("../pages/basic/login"));
const Signup = lazy(() => import("../pages/basic/signup"));
const Blogs = lazy(() => import("../pages/basic/blogs"));
const ForgotPassword = lazy(() =>
  import("../pages/basic/forgot_password").then((module) => ({
    default: module.ForgotPassword,
  })),
);
const ResetPassword = lazy(() =>
  import("../pages/basic/forgot_password").then((module) => ({
    default: module.ResetPassword,
  })),
);
const Verify_email = lazy(() => import("./../pages/basic/verify_email"));
const Check_Email = lazy(() =>
  import("../pages/basic/verify_email").then((module) => ({
    default: module.Check_Email,
  })),
);
const Resend_Email_Verification = lazy(() =>
  import("../pages/basic/verify_email").then((module) => ({
    default: module.Resend_Email_Verification,
  })),
);

export const public_routes = [
  // PUBLIC INFORMATION SITES
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/industries",
    element: <Industries />,
  },
  {
    path: "/blogs",
    element: <Blogs />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },

  //AUTH PAGES (GUEST ONLY)
  {
    path: "/login",
    element: (
      <PublicRoute>
        <Login />
      </PublicRoute>
    ),
  },
  {
    path: "/signup",
    element: (
      <PublicRoute>
        <Signup />
      </PublicRoute>
    ),
    children: [
      {
        index: true,
        element: <Choose_Role />,
      },
      {
        path: "user-info",
        element: <Enter_User_Info />,
      },
    ],
  },
  {
    path: "/check-email",
    element: <Check_Email />,
  },
  {
    path: "/check-email/resend-verification",
    element: <Resend_Email_Verification />,
  },
  {
    path: "/verify-email",
    element: <Verify_email />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/reset-password/:uid/:token",
    element: <ResetPassword />,
  },
];
