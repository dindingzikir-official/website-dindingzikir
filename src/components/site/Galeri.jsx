import { GALLERY } from "@/data/site";

export default function Galeri() {
  return (
    <section id="galeri" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-center text-3xl font-bold">Galeri</h2>
      <p className="mt-2 text-center text-sm opacity-70">
        Karya yang sudah menghiasi ruang
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {GALLERY.map((g) => (
          <figure
            key={g.index}
            className={g.wide ? "col-span-2" : "col-span-1"}
          >
            <img
              src={g.img}
              alt={g.caption}
              className="h-64 w-full rounded-2xl object-cover md:h-80"
            />
            <figcaption className="mt-2 text-center text-sm">
              {g.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
