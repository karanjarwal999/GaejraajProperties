import {
  HiOutlineHome,
  HiOutlineLocationMarker,
  HiOutlineSearch,
  HiOutlineUsers,
  HiOutlineOfficeBuilding,
  HiOutlineBadgeCheck,
  HiOutlineGift,
} from "react-icons/hi";
import styles from "../../styles/homepage.module.css";

const searchTabs = ["Buy", "Commercial", "Projects"];

const stats = [
  {
    label: "Properties Listed",
    value: "1,250+",
    icon: HiOutlineHome,
  },
  {
    label: "Happy Clients",
    value: "850+",
    icon: HiOutlineUsers,
  },
  {
    label: "Cities Covered",
    value: "25+",
    icon: HiOutlineOfficeBuilding,
  },
  {
    label: "Years Experience",
    value: "15+",
    icon: HiOutlineBadgeCheck,
  },
];

export default function HomePage() {
  return (
    <main>
      <section className={`${styles.heroSection} relative overflow-hidden`}>
        <div className={styles.heroBg}>
          <div className={`${styles.floatingShape} ${styles.shapeOne}`} />
          <div className={`${styles.floatingShape} ${styles.shapeTwo}`} />
          <div className={`${styles.floatingShape} ${styles.shapeThree}`} />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative z-[2] mx-auto max-w-4xl text-center">
            <div className={`${styles.offerBadge} hidden md:inline-flex`}>
              <HiOutlineGift className="text-base" />
              <span>Special Offer Today!</span>
            </div>

            <h1 className={styles.heroTitle}>Find Your Dream Property</h1>

            <p className="mx-auto mb-10 max-w-3xl text-lg leading-7 text-white/80 md:text-2xl">
              Discover premium residential and commercial properties with
              Gaejraaj Properties. Your journey to the perfect home starts here.
            </p>

            <div className={styles.searchShell}>
              <div className="mb-5 flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
                {searchTabs.map((tab, index) => (
                  <button
                    key={tab}
                    type="button"
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                      index === 0
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {tab}
                    {index === 0 && <span className={styles.activeTabLine} />}
                  </button>
                ))}
              </div>

              <form className="grid grid-cols-1 gap-4 xl:grid-cols-4">
                <div className="relative">
                  <HiOutlineSearch className="pointer-events-none absolute left-4 top-1/2 z-[1] -translate-y-1/2 text-lg text-white/70" />
                  <input
                    type="text"
                    placeholder="Search by location, project, or landmark"
                    className="h-14 w-full rounded-xl border border-white/10 bg-white/10 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/50 focus:border-blue-400/50 focus:bg-white/15"
                  />
                </div>

                <div className="relative">
                  <HiOutlineLocationMarker className="pointer-events-none absolute left-4 top-1/2 z-[1] -translate-y-1/2 text-lg text-white/70" />
                  <select className="h-14 w-full appearance-none rounded-xl border border-white/10 bg-white/10 pl-11 pr-4 text-sm text-white outline-none transition focus:border-blue-400/50 focus:bg-white/15">
                    <option value="" className="text-slate-900">
                      Select City
                    </option>
                    <option value="mumbai" className="text-slate-900">
                      Mumbai
                    </option>
                    <option value="delhi" className="text-slate-900">
                      Delhi
                    </option>
                    <option value="bangalore" className="text-slate-900">
                      Bangalore
                    </option>
                    <option value="hyderabad" className="text-slate-900">
                      Hyderabad
                    </option>
                  </select>
                </div>

                <div className="relative">
                  <HiOutlineHome className="pointer-events-none absolute left-4 top-1/2 z-[1] -translate-y-1/2 text-lg text-white/70" />
                  <select className="h-14 w-full appearance-none rounded-xl border border-white/10 bg-white/10 pl-11 pr-4 text-sm text-white outline-none transition focus:border-blue-400/50 focus:bg-white/15">
                    <option value="" className="text-slate-900">
                      Property Type
                    </option>
                    <option value="apartment" className="text-slate-900">
                      Apartment
                    </option>
                    <option value="villa" className="text-slate-900">
                      Villa
                    </option>
                    <option value="plot" className="text-slate-900">
                      Plot / Land
                    </option>
                    <option value="office" className="text-slate-900">
                      Office Space
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-fuchsia-500/20"
                >
                  <HiOutlineSearch className="text-lg" />
                  Search Properties
                </button>
              </form>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className={styles.statCard}>
                    <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                      <Icon className="text-3xl" />
                    </div>

                    <div className="mb-2 text-3xl font-bold md:text-4xl">
                      {item.value}
                    </div>

                    <p className="text-sm text-white/80">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
