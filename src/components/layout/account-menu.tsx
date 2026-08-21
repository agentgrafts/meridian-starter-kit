import { Link } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { useTranslation } from "react-i18next";
import { authEnabled, signOut } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { Avatar, AvatarFallback, AvatarImage, Button, Skeleton } from "@meridian/ui";

export function AccountMenu() {
  const { t } = useTranslation();
  const { user, isPending } = useCurrentUserState();

  if (isPending) {
    return <Skeleton className="size-8 rounded-full" />;
  }

  if (!user) {
    return (
      <Button asChild variant="outline" size="sm">
        <Link to="/login">{t("nav.signIn")}</Link>
      </Button>
    );
  }

  const label = user.displayName ?? user.primaryEmail ?? "Account";
  return (
    <div className="flex items-center gap-2">
      <Avatar className="size-8">
        {user.profileImageUrl ? <AvatarImage src={user.profileImageUrl} alt="" /> : null}
        <AvatarFallback>{label.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <span className="hidden max-w-32 truncate text-sm font-medium md:inline">{label}</span>
      {authEnabled ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => void signOut()}
          aria-label={t("nav.signOut")}
        >
          <LogOut />
        </Button>
      ) : null}
    </div>
  );
}
