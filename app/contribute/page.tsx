import type { Metadata } from "next";
import { Guidance } from "@/components/callouts";
import { ContactOptions } from "@/components/contact-options";
import { ReportForm } from "@/components/report-form";
import { wrap } from "@/lib/styles";

const title = "Open Student ga hissa qöşiş";
const description =
  "Eskirgan maʼlumotni tuzatiş, qöllanmalarni yaxşilaş yoki talabalik tajribangiz bilan bölişiş.";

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
        <div className="prose max-w-none prose-headings:scroll-mt-24 prose-h2:mt-12 prose-h2:text-2xl">
          <p>
            Qöllanmada xato topdingizmi yoki Latviya va Polşaga topşiriş tajribangiz bormi?
            Quyidagi forma orqali yozing. Dasturlaşni biliş şart emas.
          </p>
          <ContactOptions />

          <h2 id="report-outdated-information">Eskirgan maʼlumotni bildiriş</h2>
          <p>
            Qaysi sahifada nima özgarganini yozing. Imkon bölsa, hozirgi talabni
            körsatadigan rasmiy manba havolasini ham qöşing. Qöllanmalardagi
            xabar formasi sahifa nomini avtomatik töldiradi.
          </p>
          <p>
            Xabarlarni qölda körib çiqamiz. Maʼlumot qayta tekşirilgaç,
            qöllanmadagi tekşiruv sanasini yangilaymiz.
          </p>

          <h2 id="improve-or-extend-the-guides">Qöllanmani yaxşilaş</h2>
          <p>
            Tuşuniş qiyin bölgan joyni körsating yoki örniga yoziş mumkin bölgan
            matnni yuboring. Yangi talab yoki tölovni yozsangiz, rasmiy manbani
            yoniga qöşing.
          </p>
          <Guidance>
            <p>
              Rasmiy talab, bizning tuşuntirişimiz va talaba tajribasi alohida
              belgilanadi. Tajribangiz rasmiy talab sifatida berilmaydi.
            </p>
          </Guidance>

          <h2 id="share-your-experience">Tajribangiz bilan bölişiş</h2>
          <p>
            Latviya yoki Polşada öqigan yoki universitetga topşirgan bölsangiz, sizga nima
            yordam berganini yozing. Qaysi universitetga va qaçon topşirganingizni
            ayting. Haqiqiy xarajat, valyuta, qiyin bölgan qadam va uni qanday hal qilganingizni yozing. Ismingizni körsatiş yoki anonim qoliş istagingizni ayting. Matnni qöllanmaga qöşişga roziligingizni ham bildiring.
          </p>
        </div>
        <section id="contribution-form" className="scroll-mt-24">
          <ReportForm pageTitle={title} purpose="contribution" />
        </section>
      </div>
    </div>
  );
}
