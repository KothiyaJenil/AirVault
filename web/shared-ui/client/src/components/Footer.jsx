import { Link } from 'react-router';

export default function Footer({
  brandName = 'AirVault',
  companyName = 'Advanced Air Parts Pty Ltd',
  abn = 'XX XXX XXX XXX', // Replace with actual ABN
  address = 'Guildford, NSW 2161, Australia',
  phone = '(02) 9000 0000',
  email = 'sales@advancedairparts.com.au',
  navItems = [],
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-lg font-bold text-white">{brandName}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Residential, commercial, and industrial HVAC spare parts, air
            filtration media, compressors, fan motors, run capacitors, and
            refrigeration brassware for licensed Australian tradespeople.
          </p>
          <p className="mt-3 text-xs text-slate-400">
            Fast dispatch via Australia Post &amp; StarTrack.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            Quick Links
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            Trade Counter &amp; Details
          </h4>
          <div className="mt-3 space-y-2 text-sm text-slate-400">
            <p className="font-medium text-slate-200">{companyName}</p>
            <p>ABN: {abn}</p>
            <p>{address}</p>
            <p>
              Phone:{' '}
              <a
                href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                className="text-slate-200 hover:underline"
              >
                {phone}
              </a>
            </p>
            <p>
              Email:{' '}
              <a href={`mailto:${email}`} className="text-slate-200 hover:underline">
                {email}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {year} {companyName}. All rights reserved.
          </p>
          <p>Guildford, NSW 2161</p>
        </div>
      </div>
    </footer>
  );
}
