import { createFileRoute } from "@tanstack/react-router";
import { Streamdown } from "streamdown";
import { useTranslation } from "react-i18next";
import { handbook } from "@/data/handbook";

export const Route = createFileRoute("/app/docs")({ component: DocsPage });

function DocsPage() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header>
        <h1>{t("docs.title")}</h1>
        <p className="mt-1 text-muted-foreground">{t("docs.subtitle")}</p>
      </header>
      <article className="rounded-2xl border border-border bg-card px-5 py-6 type-body leading-relaxed md:px-8">
        <Streamdown className="prose-custom [&_h1]:type-h1 [&_h2]:type-h2 [&_h2]:mt-8 [&_p]:mt-3 [&_p]:text-muted-foreground [&_code]:type-code [&_pre]:type-code [&_pre]:mt-3 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-muted [&_pre]:p-4 [&_li]:mt-1 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          {handbook}
        </Streamdown>
      </article>
    </div>
  );
}
