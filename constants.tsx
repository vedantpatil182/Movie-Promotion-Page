
import { Character, GalleryItem, TimelineEra } from './types';

export const CHARACTERS: Character[] = [
  {
    id: 'vanguard',
    name: 'THE VANGUARD',
    class: 'Energy Class: Cyan',
    color: 'cyan',
    description: 'Master of kinetic manipulation. Able to harness the momentum of enemies to create devastating shockwaves.',
    powerLevel: 85,
    icon: 'bolt',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1MtmvDEsIS5GS-mfPw0gpPUf5wZl7bBXYGeWZHoEcPMMkOvuLJQ0AYpFpFcexAl0Gw5U86D3-FBOA-09xiO9uXtkAScSYq9mfpFmcRZffuAFwnSyo_k4uh4GhrkgFHL30Kqv0xNpd9OoltkveHnQKxeJ5j18oYEA8J5PRvzVftmNTYvaYBTcrrRzt2qm7_87R6ICIDIU2MbNIelkePHs2asvEsY39Cd-o0Sfq66yzyEog1lhhUvtEdqP2EglxJXchj5stjyI4ow'
  },
  {
    id: 'phase',
    name: 'THE PHASE',
    class: 'Energy Class: Magenta',
    color: 'fuchsia',
    description: 'Specialist in dimensional rifting. Can blink through solid matter and trap foes in temporal loops.',
    powerLevel: 92,
    icon: 'auto_awesome',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0jK68CxTP8290tunvj_bmvTXW-sqhvVE2dTKfTTScy6onGs2yPsMgSYFDY6HAbUhn5506r4S_iL_m5PQh4ZDMTcfFT72L8w0wJxMTBmdyR8bjMzVWwv8FHjVqKnYMNb1KvYdrPlUva_2VJvi0Jc_N8kphGhXB4JLwqsnpucwNiWx4YdgNceQ9IWjwohX7LOmkZPri-vIlkeDEr3SaTBLSPRO_w-u113IQqPWSzYh8QxAz-P0WxCsyCFLDsQLMCmOHyekHXz-oTg'
  },
  {
    id: 'sovereign',
    name: 'THE SOVEREIGN',
    class: 'Energy Class: Gold',
    color: 'yellow',
    description: 'Wielder of solar radiance. Commands the power of a dying star to shield allies and incinerate darkness.',
    powerLevel: 78,
    icon: 'wb_sunny',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPdT3O7S4uCFAwIqQhGp2U7nDFS22KugWyj4F-LO5QjgNt1d-HGswevWyVkKjX94uJFEA6PWPjJ9MAMMfWkFEmm7S4_0FdGS6deZ7hTP7H6eAAH1Ecg4FkdX0jEr3i8Z3qK4fOCQkqJTRVCxGSWczw9_l4n9xd6wL93QAqLlGFw1ebEyNXwLbEzJF9ivLUQDdl0vbn5j5RdwdG40ZqnWPJOhDRM0f8Fnmpxhp2yk8ichvnCgwrEyNyTSLD7zgiXoeMIJ_0f0yqAQ'
  }
];

export const GALLERY: GalleryItem[] = [
  { id: '1', category: 'Archives', title: 'CONCEPT ART VOL. 1', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCw_BVnL2cA_FV8rhArEMouVNw-LFyhj2rI91-H0YhqT1fjq07sZE92nhaTcS9hDfKtZ7XL5vSSmUk6mydQGIQttjBQiHDdM4hdT68QtvSVo5ouLB8ZtwF-4NDZp2e4-ugOGpaMkm7y3KnU73MYS9snkIejWBOV819-5_oZfUXcfUuxxxDM-NlH6YC8QkWSmP6Twx7ODoyuxcpqbSKJFHOT1QHJW7fnS3vfsOmGB_1uV7NB-WxOs-QV3n-jNW1N5Rit8ShOZGjagQ' },
  { id: '2', category: 'Production', title: 'BEHIND THE LENS', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdLQAN8J3pOBgm7bMF8Fpsziz5Y6nqSUBnGHy1Uk-Y9CWmDPYmRcPPVJ-COM03V63uTcY6YFXoSI4AaBhIjV9fFZYB40xSx-gQ-YnC7LdntPjsBSTQ55piEoKLgdupAEZw_0UFJTTW9Cnfu8n6HDbrSYyMRizdy_zuyWn7a_5C-ly0LiBvwgwdPtu-zrecEjC39le4aeKvDsBkfxlWUbwSTdMHxjdkTaNcjD_zKbzRQUXEA4GBey_gvzafOrocjdUZoA4y-sp4Mg' },
  { id: '3', category: 'Profiles', title: 'HERO LINEUP', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmkzrO0r8a6u76qIQ0oU2Qe0rB9Br7v66jDzCl4Befbp3viF7tRPfjgqiM7aASt6EkowlaTPa7YbCobBPAeqW4WZMaCIngBbppTwbPACsbfRQLEqZBzVLpUyuB-o2gUMFNzypx7Uw7TuG-0uutJxzMF3wWdgDpq0lI9qQvwfEnWeblHjB12qVHpoaycIYucpDZy-RRVNR8qWABGkk8WvzvKhZsAdg33Hr1Iz4B0NqKQK44NkV7EFq5uGejiW9naRA5-KYHQcWJHw' },
  { id: '4', category: 'Discover', title: 'LORE & WORLD', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmzf4v9TxjRazekCU7iQOWXh-OdWwznzQahABt2ehVIe-SvLGsc-xHBNcGunCNyBk4LGHPX7vUE4LjIS-i5hI5NO52NALt9fYSCbmq8zLtT79w8xtowBQmVJtyIcu2Bj8sOc8-ObRhEg2rI6-y5gr-H9mEm1lkUm1JLD98S4a_HSCtmEMxFrFrva8r2zoIikcqAgs_YyVLcZaE7REL1LjQqq11NGmiXbWz2Qgww8v1FGOGhSiOZToRvBsJDNKv0nMcVQfWMP7Eqw' }
];

export const TIMELINE: TimelineEra[] = [
  { id: 'era1', name: 'ERA 01', year: '2024: THE AWAKENING', tagline: 'The Beginning', description: 'A dormant celestial power awakens within the core of the Earth, sparking the emergence of the first generation of Defenders.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5VlbgjAF55DTcqlNo9R-YpHbp-ExTLtdFGahB9P29v9UcZv9OYBnNLLDVf2mPhwzIt6fHCwPhkjEgMEmNjPPDw9dsLGI_fzKHnmhAGF4QxoRXl3C9tYfRI1_BuqAd7mKpFgPEbMkFd8CypDbULJ0WgmXSKJLEgcsabsdhlWETVkJ82IKJobAA1QW5blpA6RcRk-ViCN4_S3VA7svb3SGGxrZTmOSFAtrKDxAlzu3s_Mh9cUdEun5hODDnOTbZDr4dKVuO095hTg' },
  { id: 'era2', name: 'ERA 02', year: '2029: THE FALLEN', tagline: 'Conflict Arises', description: 'The high cost of power is revealed as heroes turn against each other, leading to the collapse of the Global Defense Initiative.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf9wGWHbZcqI-LvbdFupZyQ8KCItYwVocUhXsGiZg88F8701cfjMrSfOVY7mmmSgSzLuJvPtYzXE1UqXBPBd5_JHv28umScFn0Ihea-7-wsoCvaCnkHsYhGxjtL_lT-Byd58mRjGMikTTPTvhpnS9sEeMnWux1QNWk3eaKjci_tK3JmD8UnGpcW9PtcfuSghODpbqknEDTrsDwdKvT65fewY1tR0NYopSd2hsnn1y3A37Pr2C_ucEFVrcIqmG4x5uPcx6cOnlfFA' },
  { id: 'era3', name: 'ERA 03', year: '2035: THE RESISTANCE', tagline: 'Unity Found', description: 'From the ashes of the old world, a decentralized network of rebels forms the Resistance to stop the Void Emperor arrival.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjJwTpuvLLoN2HrE6AJSjsJkAbSIq9a2VxkNEJhU9aaCkmwhcXPosAtKTxyhJTMpJcs_-Nm0B_iF2QX9yVUdZiqZLO4Mjsbo1FOPOcw3Itjh-_6Ea5MY9uel1aFMHX9vtJFntPXOTGzF_NFZOyL8dXpNE4CHR-h97QsICJFcmHkl8L_BeIpIysm-M7LDt0Vu7DaqWMROOm8mPRndJPII4atVf-oggKAbro0riboWVche5-KKgKbeOip8qo1NRbvPYzHVATHCansw' },
  { id: 'era4', name: 'ERA 04', year: '2042: COSMIC DAWN', tagline: 'New Dawn', description: 'Mankind takes to the stars, united under a new cosmic alliance as the true guardians of the local star cluster.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAU5Py5pjU1efnph8ypITyPG2IaaQPMCXtpSirOgWvGNgwl-Nu6QgA8Kl8i2usJVvMsjXLYa9ew2dc7KST_j5C-hRUcmi0Ebu3VWDFhV2Ve3ALCXPNVy_rdMR4gM-dZpLpdC_CZ2xyLZlhta-UBPO_vPQPHy9fwVlQy9W6EceTRB01sudKGIgsxz_7fSiSrUU8lNE2oZ1EUvN-mv7bjjdS4wa7zTg4ClBamyuHmLOaREMBnCSGMXaGXbr0U_1KA0hDOTLQmTXfYnQ' }
];
