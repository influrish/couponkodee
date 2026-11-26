import { Breadcrumb } from "@/components/breadcrumb"
import { ContactForm } from "@/components/contact-form"
import { Mail, MessageSquare, MapPin } from "lucide-react"
import { getSiteSettingsData, getCmsPage } from "@/lib/cms-settings"
import { getPageMetadata } from "@/lib/seo-meta"

export const generateMetadata = () => getPageMetadata("contact")

export default async function ContactPage() {
  const siteSettings = await getSiteSettingsData()
  const cmsPage = await getCmsPage("contact")

  const title = cmsPage?.title || "Contact Us"
  const subtitle =
    cmsPage?.subtitle ||
    "Have a question, feedback about a coupon, or interested in partnering with CouponKodee? We'd love to hear from you."

  return (
    <div className="container py-8 sm:py-12 max-w-4xl">
      <Breadcrumb
        className="mb-6"
        items={[
          { label: "Home", href: "/" },
          { label: "Contact Us", href: "/contact" },
        ]}
      />

      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight mb-3">{title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
          {cmsPage?.body && (
            <div className="mt-4 prose prose-slate max-w-none text-muted-foreground whitespace-pre-wrap">
              {cmsPage.body}
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-6 my-8">
          <div className="surface-card surface-card--static p-6 text-center flex flex-col items-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="font-semibold mb-1">Email Support</h3>
            <p className="text-xs text-muted-foreground mb-3">General inquiries & deal reports</p>
            <a
              href={`mailto:${siteSettings.contact.supportEmail}`}
              className="text-sm font-medium text-primary hover:underline"
            >
              {siteSettings.contact.supportEmail}
            </a>
          </div>

          <div className="surface-card surface-card--static p-6 text-center flex flex-col items-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h3 className="font-semibold mb-1">Partnerships</h3>
            <p className="text-xs text-muted-foreground mb-3">Merchants & Affiliate Networks</p>
            <a
              href={`mailto:${siteSettings.contact.partnershipsEmail}`}
              className="text-sm font-medium text-primary hover:underline"
            >
              {siteSettings.contact.partnershipsEmail}
            </a>
          </div>

          <div className="surface-card surface-card--static p-6 text-center flex flex-col items-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-semibold mb-1">Headquarters</h3>
            <p className="text-xs text-muted-foreground mb-3">Operating across India & Global</p>
            <span className="text-sm font-medium text-foreground text-center">
              {siteSettings.contact.address}
            </span>
          </div>
        </div>

        <section className="surface-card surface-card--static p-8 space-y-6">
          <h2 className="text-2xl font-semibold">Send us a Message</h2>
          <p className="text-sm text-muted-foreground">
            Fill out the form below and our team will get back to you within 24-48 business hours.
          </p>
          <ContactForm />
        </section>
      </div>
    </div>
  )
}
