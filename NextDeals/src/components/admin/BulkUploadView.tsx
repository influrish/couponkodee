import { DefaultTemplate } from "@payloadcms/next/templates"
import { Gutter } from "@payloadcms/ui"
import { redirect } from "next/navigation"
import type { AdminViewServerProps } from "payload"

import { BulkUploadForm } from "./BulkUploadForm"

export function BulkUploadView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, visibleEntities, locale } = initPageResult
  if (!req.user) redirect("/admin/login")

  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={locale}
      params={params}
      payload={req.payload}
      permissions={permissions}
      searchParams={searchParams}
      user={req.user}
      visibleEntities={visibleEntities}
    >
      <Gutter>
        <BulkUploadForm />
      </Gutter>
    </DefaultTemplate>
  )
}
