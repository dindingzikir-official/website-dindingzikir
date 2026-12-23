import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { waLink } from "@/data/site";

const ARTICLES = [
  {
    id: "filosofi-shodo-wabisabi",
    tag: "FILOSOFI & ESTETIKA",
    tag_en: "PHILOSOPHY & AESTHETICS",
    date: "18 Des 2026",
    readTime: "4 mnt baca",
    readTime_en: "4 min read",
    cover: "/images/masterpiece/masterpiece-allah.jpg",
    title: "Filosofi Kaligrafi Shodo & Wabi-Sabi: Saat Mata Memandang, Hati Berdzikir",
    title_en: "Shodo & Wabi-Sabi Calligraphy Philosophy: When Eyes Behold, the Heart Remembers",
    excerpt:
      "Mengapa perpaduan sapuan kuas spontan Shodo dan ketenangan ruang Wabi-Sabi mampu mengubah dinding rumah menjadi ruang dzikir yang hidup tanpa kehilangan kemurnian huruf Arab.",
    excerpt_en:
      "How blending spontaneous Shodo brushwork with Wabi-Sabi spatial serenity transforms living walls into a living sanctuary of remembrance without losing Arabic letterform purity.",
    content: [
      "Di tengah ritme hidup modern yang serba cepat, dinding rumah sering kali hanya diisi dekorasi yang memanjakan mata namun hampa makna. DindingZikir lahir dari sebuah gagasan sederhana namun mendalam: menghadirkan 'autopilot dzikir'—di mana setiap kali pandangan mata beristirahat pada dinding ruangan, hati secara refleks mengingat Allah.",
      "Secara artistik, karya-karya DindingZikir memadukan dua disiplin yang tampak jauh namun sejiwa: kemurnian anatomi huruf Arab dengan ekspresi sapuan kuas Shodo Jepang dalam atmosfer Wabi-Sabi. Wabi-Sabi mengajarkan kita menemukan keindahan dalam kesederhanaan, ketidaksempurnaan alami, dan keheningan.",
      "Ketika tarikan tinta hitam pekat bertemu ruang kosong (ma) di atas kanvas atau kertas berserat alami, yang muncul bukan sekadar hiasan dinding islami, melainkan jangkar ketenangan. Baik di ruang keluarga, ruang kerja eksekutif, maupun sudut kontemplasi pribadi, kaligrafi kontemporer ini bekerja dalam diam menenangkan batin penghuninya.",
    ],
    content_en: [
      "Amidst today's fast-paced rhythm, home walls are often filled with purely decorative pieces devoid of spiritual depth. DindingZikir was born from a simple yet profound intention: creating an 'autopilot of remembrance'—where every time the eyes rest upon a wall, the heart instinctively remembers Allah.",
      "Artistically, DindingZikir unites two seemingly distant yet kindred traditions: the structural integrity of Arabic letterforms and the expressive spontaneity of Japanese Shodo brushwork within a Wabi-Sabi atmosphere. Wabi-Sabi teaches us to discover beauty in simplicity, natural imperfection, and stillness.",
      "When deep black ink meets breathing negative space upon canvas or textured paper, the result is more than Islamic wall art—it becomes an anchor of tranquility for living spaces, executive offices, and personal sanctuaries.",
    ],
  },
    {
    id: "kisah-seri-muhasabah",
    tag: "DI BALIK KARYA",
    tag_en: "BEHIND THE WORK",
    date: "18 Des 2026",
    readTime: "3 mnt baca",
    readTime_en: "3 min read",
    cover: "/images/muhasabah/mockup-muhasabah-series-all.jpg",
    title: "Spons Bekas & Kertas Pembungkus: Kisah Kesederhanaan di Balik Seri Muhasabah",
    title_en: "Repurposed Foam & Wrapping Paper: The Story of Humility Behind the Muhasabah Series",
    excerpt:
      "Seri Muhasabah (Waqfah, Muraqabah, Muhasabah, Taubah) tidak dilukis dengan kuas mahal, melainkan spons bekas elektronik di atas kertas pembungkus nasi Padang berserat alami.",
    excerpt_en:
      "The Muhasabah Series (Waqfah, Muraqabah, Muhasabah, Taubah) was painted not with luxury brushes, but with repurposed electronic foam on natural textured wrapping paper.",
    content: [
      "Keindahan spiritual tidak pernah bergantung pada kemewahan alat. Prinsip inilah yang melatarbelakangi lahirnya Seri Muhasabah—empat karya yang merekam perjalanan batin seorang hamba pulang menuju Tuhannya: Waqfah (berhenti sejenak), Muraqabah (mawas diri), Muhasabah (menimbang diri), dan Taubah (kembali bertaubat).",
      "Alih-alih menggunakan kuas kaligrafi konvensional atau kertas pabrikan mewah, keempat karya orisinal ini dilukis menggunakan potongan spons bekas komponen elektronik di atas serat alami kertas pembungkus nasi Padang. Pori-pori spons menghasilkan efek dry-brush (kasure) yang mentah dan jujur, sementara serat cokelat kertas menghadirkan kehangatan organik yang tak tergantikan.",
      "Bagi kolektor seni kontemporer, kejujuran material (provenance) inilah yang memberi jiwa pada sebuah karya. Setiap tarikan garis dalam Seri Muhasabah menjadi pengingat bahwa di hadapan-Nya, manusia kembali dalam keadaan paling bersahaja.",
    ],
    content_en: [
      "Spiritual beauty has never depended on luxurious tools. This conviction gave birth to the Muhasabah Series—four works tracing the inward journey of a servant returning to God: Waqfah (Sacred Pause), Muraqabah (Watchful Presence), Muhasabah (Reckoning of the Soul), and Taubah (Returning to Him).",
      "Instead of conventional calligraphy brushes or expensive paper, these four originals were hand-painted using repurposed electronic packaging foam on natural Padang rice-wrapping paper. The foam pores create raw dry-brush textures, while the brown paper fibers radiate irreplaceable organic warmth.",
      "For contemporary art collectors, this honesty of material gives a work its true soul—reminding us that before the Divine, we return in our humblest state.",
    ],
  },
    {
    id: "hampers-pernikahan-box-kayu-jati",
    tag: "PANDUAN HAMPERS KAYU JATI",
    tag_en: "TEAK WOOD HAMPER GUIDE",
    date: "23 Des 2026",
    readTime: "3 mnt baca",
    readTime_en: "3 min read",
    cover: "/images/hampers-asli-terbuka.jpg",
    title: "Hampers Kayu Jati Eksklusif Ukir Nama: Kado Pernikahan & Apresiasi yang Abadi",
    title_en: "Exclusive Name-Engraved Teak Wood Hampers: An Enduring Wedding & Executive Gift",
    excerpt:
      "Mengapa hampers kayu jati eksklusif berisi kaligrafi kontemporer dan floating frame menjadi pilihan kado pernikahan serta bingkisan korporat yang berkesan sepanjang masa.",
    excerpt_en:
      "Why exclusive teak wood hampers featuring contemporary calligraphy in a floating frame make an unforgettable wedding and executive gift.",
    content: [
      "Mencari hampers kayu jati yang benar-benar berkesan untuk hadiah pernikahan sahabat, keluarga, maupun apresiasi relasi bisnis sering kali menjadi tantangan tersendiri. Bingkisan konsumsi cepat habis, sementara dekorasi pabrikan massal mudah terlupakan.",
      "Hampers Kayu Jati Eksklusif dindingzikir dirancang sebagai hadiah yang terus hidup dan mengalirkan doa di rumah baru penerima. Di dalamnya tersimpan lukisan kaligrafi kontemporer buatan tangan—seperti seri The Sacred Alchemy of Love (Mahabbah, Sidq, Tadhiyah, Wafa)—yang dibingkai dalam floating frame modern.",
      "Setiap karya dikemas di dalam box kayu jati solid berukuran 33×33 cm yang diukir khusus dengan nama pengantin atau penerima, berlapis kain satin lembut, dilengkapi Sertifikat Keaslian bertanda tangan seniman M. Samsudin dari studio Gunung Putri, Bogor, serta rigid hardbox mewah siap serah terima.",
    ],
    content_en: [
      "Choosing an exclusive teak wood hamper for a meaningful wedding or corporate gift for close friends, family, or esteemed partners is always a thoughtful endeavor. Consumables fade quickly, while mass-produced items are easily forgotten.",
      "dindingzikir's Exclusive Teak Wood Hamper is crafted as an enduring gift that radiates prayer inside the recipient's home—housing handcrafted contemporary calligraphy such as The Sacred Alchemy of Love series inside a modern floating frame.",
      "Each piece rests inside a solid 33×33 cm teak wood box custom-engraved with the recipient's name, lined with soft satin, accompanied by a signed Certificate of Authenticity by artist M. Samsudin from our Gunung Putri studio, and a luxury rigid hardbox.",
    ],
  },

];
export default function Jurnal() {
  const [selectedPost, setSelectedPost] = useState(null);
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section id="jurnal" className="mx-auto max-w-6xl px-5 py-16 border-t border-black/10">
      <div className="text-center">
        <span className="inline-block rounded-full border border-[#8B5E3C]/40 px-3 py-1 text-[11px] uppercase tracking-widest text-[#8B5E3C]">
          {isEn ? "Curatorial Journal" : "Jurnal Kuratorial"}
        </span>
        <h2 className="mt-3 text-3xl font-bold">
          {isEn ? "Notes on Art, Space & Remembrance" : "Catatan Seni, Ruang & Dzikir"}
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm opacity-70">
          {isEn
            ? "Exploring contemporary Shodo calligraphy, Wabi-Sabi philosophy, and meaningful spiritual gifting."
            : "Menyelami filosofi kaligrafi kontemporer Shodo, estetika Wabi-Sabi, dan makna di balik setiap karya."}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {ARTICLES.map((post) => {
          const title = isEn ? post.title_en : post.title;
          const excerpt = isEn ? post.excerpt_en : post.excerpt;
          const tag = isEn ? post.tag_en : post.tag;
          const readTime = isEn ? post.readTime_en : post.readTime;

          return (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-black/10 bg-[#F8F6F0] transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#EFECE4]">
                <img
                  src={post.cover}
                  alt={title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-[10px] tracking-wider text-white backdrop-blur-sm">
                  {tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="text-xs opacity-60">
                    {post.date} • {readTime}
                  </div>
                  <h3 className="mt-2 text-lg font-bold leading-snug group-hover:underline">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-80">
                    {excerpt}
                  </p>
                </div>

                <div className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#8B5E3C]">
                  {isEn ? "Read Curatorial Note →" : "Baca Artikel Lengkap →"}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {selectedPost && (
        <div
          onClick={() => setSelectedPost(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm md:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#F8F6F0] p-6 text-[#1F1D1B] shadow-2xl md:p-8"
          >
            <button
              onClick={() => setSelectedPost(null)}
              aria-label="Close"
              className="sticky float-right top-0 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-sm text-white hover:bg-black"
            >
              ✕
            </button>

            <span className="inline-block rounded-full border border-[#8B5E3C]/40 px-3 py-1 text-[11px] uppercase tracking-wider text-[#8B5E3C]">
              {isEn ? selectedPost.tag_en : selectedPost.tag}
            </span>

            <h3 className="mt-3 text-2xl font-bold leading-snug">
              {isEn ? selectedPost.title_en : selectedPost.title}
            </h3>

            <div className="mt-2 text-xs opacity-60">
              {selectedPost.date} • {isEn ? selectedPost.readTime_en : selectedPost.readTime} • dindingzikir Studio
            </div>

            <img
              src={selectedPost.cover}
              alt={isEn ? selectedPost.title_en : selectedPost.title}
              className="mt-5 h-60 w-full rounded-2xl object-cover"
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#1F1D1B]/90 md:text-base">
              {(isEn ? selectedPost.content_en : selectedPost.content).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-black/10 pt-5">
              <a
                href={waLink(
                  isEn
                    ? `Assalamu'alaikum dindingzikir, I just read your journal "${selectedPost.title_en}" and would love to consult about an artwork.`
                    : `Assalamu'alaikum dindingzikir, saya baru membaca jurnal "${selectedPost.title}" dan ingin berkonsultasi mengenai karya kaligrafi.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-full bg-[#1F1D1B] py-3 text-center text-sm font-medium text-white transition hover:bg-black"
              >
                {isEn ? "Consult with Artist via WhatsApp" : "Konsultasi Karya via WhatsApp"}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


