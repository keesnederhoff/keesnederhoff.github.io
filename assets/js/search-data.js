// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Peer-reviewed publications in reverse chronological order. See my CV for a list of first-author papers.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "Selected open-source projects and research software from my GitHub profile.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-resume",
          title: "Resume",
          description: "Resume for Dr. C.M. (Kees) Nederhoff - Coastal Scientist specializing in flood risk, hydrodynamics, and nature-based solutions. Last updated October 2025",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-completing-a-phd-while-working-full-time-reflections-from-my-defense",
        
          title: "Completing a PhD While Working Full-Time - Reflections from My Defense",
        
        description: "Reflections on completing a PhD in Coastal Engineering while maintaining a full-time research position, navigating time zones, evening classes, and building a coherent research program",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/phd/";
          
        },
      },{id: "news-oral-presentation-on-morphodynamic-modeling-of-eden-landing-at-american-shore-and-beach-preservation-association-asbpa-national-coastal-conference-long-beach-ca",
          title: 'Oral presentation on morphodynamic modeling of Eden Landing at American Shore and Beach...',
          description: "",
          section: "News",},{id: "news-new-paper-published-mitigating-flood-risks-in-urban-estuaries-tidal-dynamics-shoreline-hardening-nature-based-solutions-and-floodgates-in-san-francisco-bay-in-asce-journal-of-waterway-port-coastal-and-ocean-engineering",
          title: 'New paper published: “Mitigating Flood Risks in Urban Estuaries: Tidal Dynamics, Shoreline Hardening,...',
          description: "",
          section: "News",},{id: "news-presented-research-on-san-francisco-bay-compound-flooding-at-state-of-the-estuary-conference-oakland-ca",
          title: 'Presented research on San Francisco Bay compound flooding at State of the Estuary...',
          description: "",
          section: "News",},{id: "news-back-in-the-netherlands-this-week-and-grateful-for-the-chance-to-reconnect-with-family-friends-and-colleagues-at-deltares-i-also-had-the-opportunity-to-present-our-delft3d-urban-pilot-application-for-the-alameda-county-flood-control-district-along-with-recent-work-on-mitigating-flood-risks-in-san-francisco-bay-through-tidal-dynamics-shoreline-hardening-nature-based-solutions-and-floodgates-i-shared-a-short-reflection-on-linkedin",
          title: 'Back in the Netherlands this week and grateful for the chance to reconnect...',
          description: "",
          section: "News",},{id: "news-just-returned-from-the-2026-alaska-marine-science-symposium-amss-in-anchorage-where-i-presented-collaborative-usgs-uaf-work-on-coastal-hazards-across-alaska",
          title: 'Just returned from the 2026 Alaska Marine Science Symposium (AMSS) in Anchorage, where...',
          description: "",
          section: "News",},{id: "news-just-came-back-from-icce-2026-in-galveston",
          title: 'Just came back from ICCE 2026 in Galveston',
          description: "",
          section: "News",},{id: "news-new-paper-out-in-nhess-selected-as-a-highlight-paper-beyond-the-100-year-flood-probabilistic-flood-hazard-assessment-for-king-and-pierce-counties-under-future-climate-scenarios-with-kai-parker-washington-dept-of-ecology-and-eric-grossman-usgs",
          title: 'New paper out in NHESS, selected as a Highlight paper: Beyond the 100-year...',
          description: "",
          section: "News",},{id: "news-some-reflections-after-attending-the-restore-america-s-estuaries-rae-coastal-amp-amp-estuarine-summit-in-san-francisco",
          title: 'Some reflections after attending the Restore America’s Estuaries (RAE) Coastal &amp;amp;amp; Estuarine Summit...',
          description: "",
          section: "News",},{id: "news-do-you-know-of-wave-measurements-in-san-francisco-bay-that-we-do-not-have-yet-we-are-working-on-a-new-wave-model-of-the-bay-a-coupled-delft3d-fm-and-swan-hindcast-with-usgs-sfei-integral-stanford-and-alameda-county-flood-control-district",
          title: 'Do you know of wave measurements in San Francisco Bay that we do...',
          description: "",
          section: "News",},{id: "news-fma-big-data-modeling-symposium-on-november-19-at-the-usace-bay-model-visitor-center-in-sausalito",
          title: 'FMA Big Data Modeling Symposium on November 19 at the USACE Bay Model...',
          description: "",
          section: "News",},{id: "news-sfincs-v2-5-0-hautacam-is-out-the-2026-delft-software-days-also-celebrated-10-years-of-sfincs",
          title: 'SFINCS v2.5.0 “Hautacam” is out. The 2026 Delft Software Days also celebrated 10...',
          description: "",
          section: "News",},{id: "news-experimental-forecast-viewer-for-the-bay-area-water-levels-and-waves-from-the-delft3d-fm-sf-bay-delta-community-model-twice-a-day-and-5-days-ahead-at-d3d-baydelta-org",
          title: 'Experimental forecast viewer for the Bay Area: water levels and waves from the...',
          description: "",
          section: "News",},{id: "news-thanks-to-everyone-who-came-out-to-the-chieftain-on-thursday-night-during-agu-drinks-for-people-who-use-sfincs-xbeach-delft3d-fm-wflow-and-delft-fews-we-will-try-to-do-it-again-next-year",
          title: 'Thanks to everyone who came out to The Chieftain on Thursday night during...',
          description: "",
          section: "News",},{id: "news-new-paper-out-in-communications-earth-amp-amp-environment-synergistic-coastal-flood-protection-by-coral-reefs-and-mangroves-with-karen-thorne-kevin-buffington-ken-krauss-michael-beck-and-curt-storlazzi-and-a-short-film-of-the-model-runs",
          title: 'New paper out in Communications Earth &amp;amp;amp; Environment: Synergistic coastal flood protection by...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%65%65%73.%6E%65%64%65%72%68%6F%66%66@%64%65%6C%74%61%72%65%73-%75%73%61.%75%73", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/keesnederhoff", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/kees-nederhoff", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-0552-3428", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=upIx3HkAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
