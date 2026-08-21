import { createFileRoute } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { z } from "zod";
import { setLocale, type Locale } from "@meridian/shared";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@meridian/ui";

export const Route = createFileRoute("/app/settings")({ component: SettingsPage });

const schema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.email("Enter a valid email"),
});

function SettingsPage() {
  const { t, i18n } = useTranslation();
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "Meridian operator", email: "ops@meridian.dev" },
  });

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header>
        <h1>{t("settings.title")}</h1>
        <p className="mt-1 text-muted-foreground">{t("settings.subtitle")}</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>{t("settings.profile")}</CardTitle>
          <CardDescription>React Hook Form + Zod, wired through the kit.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              className="space-y-4"
              onSubmit={form.handleSubmit(() => toast.success(t("settings.saved")))}
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Display name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">{t("settings.save")}</Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("settings.language")}</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel>Locale</FieldLabel>
              <Select
                value={i18n.language.startsWith("zh") ? "zh" : "en"}
                onValueChange={(value) => setLocale(value as Locale)}
              >
                <SelectTrigger className="max-w-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="zh">中文</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>{t("settings.theme")}</FieldLabel>
              <FieldDescription>{t("settings.themeHint")}</FieldDescription>
              <ThemeToggle />
            </Field>
            <Field orientation="horizontal">
              <input
                id="n1"
                type="checkbox"
                defaultChecked
                suppressHydrationWarning
                className="peer size-4 rounded border border-input accent-primary"
              />
              <FieldLabel htmlFor="n1">{t("settings.notifications")}</FieldLabel>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  );
}
