import { createFileRoute } from "@tanstack/react-router";
import { ResetForm } from "./reset-password";

export const Route = createFileRoute("/reset-password/$token")({
  component: function ResetPasswordToken() {
    const { token } = Route.useParams();
    return <ResetForm token={token} />;
  },
});
