// Repository-grounded project notes. Describe the implementation, not unverified
// individual ownership, production reach, accuracy, or performance metrics.
export const cases={
 MarketRadar:{
  problem:'Marketplace research requires gathering product and review information across sources, while avoiding duplicate work and managing request limits.',
  role:'Software development internship project at Createch Software House.',
  approach:'A Vue interface sends search and refresh requests to FastAPI. Scraper adapters collect product data; the backend normalizes and stores results and supplies dashboard metrics.',
  flow:['Search & filters','FastAPI search API','Scrape manager & adapters','Database / snapshots','Analytics dashboard'],
  challenge:'Repeated requests for the same keyword can waste scraping quota. The scrape manager uses cache lookups, single-flight deduplication and per-source concurrency limits; stale data is explicitly distinguishable from fresh results.',
  result:'The repository includes product and review search, historical snapshots, report exports, scheduled crawling and Telegram notification services. These are implemented features, not measured business outcomes.',
  evidence:[['Scrape manager','backend/services/scrape_manager.py'],['Search API','backend/routers/search.py'],['Data models','backend/models.py']]
 },
 'photobooth-ai':{
  problem:'A photobooth kiosk needs a guided workflow for capturing a photo, selecting a creative theme, processing the image, and delivering the finished result.',
  role:'Software development internship project at Createch Software House.',
  approach:'Next.js routes organize the kiosk flow; Zustand manages session data, AI generation is handled by a server API, and browser canvas composites the resulting photo and selected frame.',
  flow:['Camera & theme selection','Session state','AI generation API','Canvas composition','Result & sharing'],
  challenge:'Images of different sizes must fit frame openings without distortion. The processing page detects frame holes, computes a center crop and uses a server-side image proxy for externally hosted image assets.',
  result:'The source includes camera, theme, frame, sticker, processing and result screens, plus admin tools for presets and frame libraries.',
  evidence:[['AI API','src/app/api/generate-ai/route.js'],['Image processing','src/app/(kiosk)/proses/page.js'],['Result screen','src/app/(kiosk)/hasil/page.js']]
 },
 'predik-soccer':{
  problem:'A single predicted score hides the uncertainty of football outcomes. An analytics interface needs probability distributions and context from historical team data.',
  role:'Software development internship project at Createch Software House.',
  approach:'Python processes team data and expected-goals inputs. A Monte Carlo engine simulates 10,000 matches by default; FastAPI exposes predictions, while Vue provides the analytics interface.',
  flow:['Historical / team data','xG & team features','10k simulations','FastAPI / SQLite logs','Vue analytics'],
  challenge:'Raw simulations may produce unrealistic scores. The engine clamps xG inputs and applies margin constraints when selecting a projected score; model evaluation and retraining are documented separately.',
  result:'The repository includes match predictions, league projections, club analytics, UCL simulations and evaluation tooling. The simulation count is not a claim of prediction accuracy.',
  evidence:[['Prediction engine','backend/run_prediction.py'],['API entry point','backend/app.py'],['Project documentation','README.md']]
 },
 photobooth:{
  problem:'Creating printable photobooth frames manually involves repetitive layout decisions, image editing and correct photo-slot placement.',
  role:'Software development internship project at Createch Software House.',
  approach:'A React and Konva canvas provides interactive frame editing; FastAPI connects AI generation and structured layout services with templates and SQLite persistence.',
  flow:['Paper size & photo slots','React / Konva editor','FastAPI layout & AI','Template storage','Booth mode'],
  challenge:'Automatically generated frames need consistent dimensions and slot placement. The layout service computes margins, available canvas space, orientation-aware slots and placement order.',
  result:'The application includes a template editor, AI frame generation, layout controls, upload tools and a booth workflow. The screenshot shows an example of a generated frame in the editor.',
  evidence:[['Layout service','backend/services/layout_service.py'],['AI router','backend/routers/ai.py'],['Canvas component','src/components/canvas/StageCanvas.jsx']]
 },
 ArsenaStudio:{
  problem:'An architecture studio needs a clear digital introduction to its services and projects.',
  role:'Portfolio project.',
  approach:'React and Vite deliver the landing page and dashboard; Supabase connects application data and supporting services.',
  flow:['Landing page','React routes','Dashboard / auth','Supabase'],
  challenge:'Keeping the public-facing studio experience distinct from the application dashboard and login flow.',
  result:'The repository contains landing, dashboard and login pages, a database migration and supporting server functions.',
  evidence:[['Landing page','src/pages/Landing.jsx'],['Dashboard','src/pages/Dashboard.jsx'],['Application entry','src/App.jsx']]
 },
 'gym-management-iot':{
  problem:'Gym operators need a structured way to manage member access, packages and attendance.',
  role:'School final project, Rekayasa Perangkat Lunak.',
  approach:'Laravel separates controllers, models and database migrations. Admin controllers coordinate members, packages, check-ins and payments.',
  flow:['Member / check-in','Laravel routes','Controllers','Models & database','Admin dashboard'],
  challenge:'Representing membership validity and check-in records consistently alongside packages and payments.',
  result:'The repository contains check-in controllers, member and payment models, administration pages, and an expired-members update command.',
  evidence:[['Member controller','app/Http/Controllers/Admin/MemberController.php'],['Check-in station','app/Http/Controllers/CheckinStationController.php'],['Membership model','app/Models/Member.php']]
 },
 cineverse:{
  problem:'Film discovery needs a readable browsing experience that simplifies finding films and saving titles of interest.',
  role:'Portfolio project.',
  approach:'React components separate movie cards, details, trailers, navigation and watchlist; shared context manages watchlist state.',
  flow:['Movie data','React components','Details & trailers','Watchlist context'],
  challenge:'Coordinating movie details and watchlist state across multiple interface components.',
  result:'The repository contains movie detail and trailer modals, movie cards and a watchlist sidebar.',
  evidence:[['Movie details','src/components/MovieDetailModal.jsx'],['Watchlist context','src/context/WatchlistContext.jsx'],['Application entry','src/App.jsx']]
 },
 'sistem-splitbill':{
  problem:'Groups planning trips need a central place to organize shared information and expenses.',
  role:'Portfolio project.',
  approach:'Next.js organizes dashboard and trip pages with a Supabase integration and trip service.',
  flow:['Trip dashboard','Trip details','Trip service','Supabase'],
  challenge:'Keeping per-trip data and user session state organized across dashboard, settings and trip routes.',
  result:'The repository includes authentication, trip detail, dashboard and settings pages, plus a trip data service.',
  evidence:[['Trip detail page','src/app/trip/[id]/page.tsx'],['Trip service','src/lib/tripService.ts'],['Dashboard','src/app/dashboard/page.tsx']]
 },
 'my-portofolio':{
  problem:'A portfolio must communicate both engineering ability and design judgment without making project discovery difficult.',
  role:'Personal portfolio and professional identity.',
  approach:'The Next.js and JavaScript implementation uses reusable project data, accessible details, responsive layouts, theme switching and a statically exported site.',
  flow:['Project data','React components','Interactive gallery','Static export'],
  challenge:'Preserving click-to-open behavior while also supporting a draggable, continuously looping project gallery.',
  result:'The redesigned preview includes a project gallery, case studies, experience, education, skills, certificates and contact links.',
  evidence:[]
 }
};
