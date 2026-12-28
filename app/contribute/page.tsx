import type { Metadata } from "next";
import { ContactOptions } from "@/components/contact-options";
import { ReportForm } from "@/components/report-form";
import { wrap } from "@/lib/styles";

const title = "Hissa qöşiş";
const description =
  "Xato haqida xabar bering, savol bering yoki tajribangiz bilan bölişing.";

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
        <ReportForm pageTitle="" purpose="contribution" />
        <div className="prose max-w-none prose-headings:scroll-mt-24 prose-h2:mt-12 prose-h2:text-2xl">
          <ContactOptions showFormLink={false} />

          <h2 id="report-outdated-information">Eskirgan maʼlumot</h2>
          <p>
            Qaysi sahifada nima özgarganini yozing. Imkon bölsa, rasmiy manbaga
            havola qöşing. Qöllanmadan yozsangiz, sahifa nomi avtomatik töldiriladi.
          </p>

          <h2 id="improve-or-extend-the-guides">Matnga tuzatiş</h2>
          <p>
            Tuşunarsiz jumlani yuboring. Xohlasangiz, örniga nima yozişni taklif qiling.
          </p>

          <h2 id="share-your-experience">Talaba tajribasi</h2>
          <p>
            Qaysi yili qaysi universitetga topşirdingiz? Xarajatlarni valyutasi bilan
            yozing. Qayerda qiynaldingiz? Nima yordam berdi?
          </p>
          <p>
            Hikoyangizni “Talaba tajribasi” sifatida eʼlon qilişga rozimisiz?
            Ismingizni körsatişimizni xohlaysizmi?
          </p>
        </div>
      </div>
    </div>
  );
}
