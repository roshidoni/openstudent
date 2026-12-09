import type { Metadata } from "next";
import { Guidance } from "@/components/callouts";
import { ContactOptions } from "@/components/contact-options";
import { ContributionMessageButton, ReportForm } from "@/components/report-form";
import { wrap } from "@/lib/styles";

const title = "Open Student qöllanmalariga hissa qöşiş";
const description =
  "Qöllanmada xato topdingizmi? Bizga yozing yoki xorijda qanday öqişga kirganingizni aytib bering.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contribute" },
};

export default function ContributePage() {
  return (
    <div className={`${wrap} py-12 lg:py-16`}>
      <div className="max-w-2xl">
        <header className="mb-12">
          <h1 className="text-3xl font-medium tracking-tight text-balance text-ink sm:text-4xl sm:leading-[1.15]">
            {title}
          </h1>
        </header>
        <ReportForm pageTitle="" purpose="contribution">
          <div className="prose max-w-none prose-headings:scroll-mt-24 prose-h2:mt-12 prose-h2:text-2xl">
            <p>
              Qöllanmaning biror joyi tuşunarsizmi? Siz ariza topşirganingizda tartib
              boşqaça bölganmi? Quyidagi forma orqali bizga yozing.
            </p>
            <ContactOptions messageAction={<ContributionMessageButton />} />

            <h2 id="report-outdated-information">Eskirgan maʼlumotni bildiriş</h2>
            <p>
              Qaysi sahifada nima özgarganini yozing. Imkon bölsa, yangi talab eʼlon
              qilingan rasmiy sahifaga havola qöşing. Qöllanmaning özidan yozsangiz,
              sahifa nomi xabarga avtomatik qöşiladi.
            </p>
            <p>
              Har bir xabarni öqib çiqamiz. Maʼlumotni tekşirgaç, qöllanmadagi sanani yangilaymiz.
            </p>

            <h2 id="improve-or-extend-the-guides">Qöllanmani yaxşilaş</h2>
            <p>
              Tuşunarsiz jumlani bizga yuboring. Xohlasangiz, örniga öz variantingizni ham
              taklif qiling. Yangi talab yoki tölov haqida yozsangiz,
              rasmiy manbaga havola qöşing.
            </p>
            <Guidance>
              <p>
                Qöllanmada rasmiy talablar va maslahatlar alohida belgilangan. Siz
                yuborgan hikoyaga “Talaba tajribasi” deb yozamiz.
              </p>
            </Guidance>

            <h2 id="share-your-experience">Tajribangizni aytib bering</h2>
            <p>
              Qaysi universitetga, qaysi yili topşirdingiz? Qança pul sarfladingiz va
              qaysi valyutada? Qayerda qiynaldingiz, nima yordam berdi? Hikoyangizni
              qöllanmada eʼlon qilişimizga rozimisiz, şuni ham yozing. Xohlasangiz,
              ismingizni körsatmaymiz.
            </p>
          </div>
        </ReportForm>
      </div>
    </div>
  );
}
