export const navItems = [
  {
    name: "HOME",
    href: "/",
  },
  {
    name: "TENTANG KAMI",
    subitems: [
      { name: "VISI & MISI", href: "/programa" },
      { name: "FASILITAS", href: "/programaa" },
      { name: "GURU & STAFF", href: "/programaaa" },
    ],
  },
  {
    name: "PROGRAM",
    subitems: [
      {
        name: "PROGRAM PEMBELAJARAN",
        subitems: [
          { name: "TAMAN KANAK", href: "/tk" },
          { name: "SEKOLAH DASAR", href: "/sd" },
          { name: "SEKOLAH MENENGAH PERTAMA", href: "/smp" },
        ],
      },
      { name: "AKTIVITAS SEKOLAH", href: "/activity" },
      { name: "KURIKULUM & METODE BELAJAR", href: "/curriculum" },
    ],
  },
  {
    name: "PENDAFTARAN",
    href: "/regist",
  },
  {
    name: "HUBUNGI KAMI",
    href: "/contact",
  },
];
