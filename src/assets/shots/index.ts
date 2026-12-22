// Light and dark app screenshots for the site (status bar cleaned, 600 px wide). Made by a script, not by hand.

import homeL from "./home-light.jpg";
import homeD from "./home-dark.jpg";
import homeScrolledL from "./homeScrolled-light.jpg";
import homeScrolledD from "./homeScrolled-dark.jpg";
import overviewL from "./overview-light.jpg";
import overviewD from "./overview-dark.jpg";
import hardtimesL from "./hardtimes-light.jpg";
import hardtimesD from "./hardtimes-dark.jpg";
import triggersL from "./triggers-light.jpg";
import triggersD from "./triggers-dark.jpg";
import screentimeL from "./screentime-light.jpg";
import screentimeD from "./screentime-dark.jpg";
import reportsL from "./reports-light.jpg";
import reportsD from "./reports-dark.jpg";
import fortressL from "./fortress-light.jpg";
import fortressD from "./fortress-dark.jpg";
import appblockerL from "./appblocker-light.jpg";
import appblockerD from "./appblocker-dark.jpg";
import reelsL from "./reels-light.jpg";
import reelsD from "./reels-dark.jpg";
import dailylimitL from "./dailylimit-light.jpg";
import dailylimitD from "./dailylimit-dark.jpg";
import partnerPageL from "./partnerPage-light.jpg";
import partnerPageD from "./partnerPage-dark.jpg";
import pHomeL from "./pHome-light.jpg";
import pHomeD from "./pHome-dark.jpg";
import pPermissionsL from "./pPermissions-light.jpg";
import pPermissionsD from "./pPermissions-dark.jpg";
import pAnalyticsL from "./pAnalytics-light.jpg";
import pAnalyticsD from "./pAnalytics-dark.jpg";
import pWeeklyL from "./pWeekly-light.jpg";
import pWeeklyD from "./pWeekly-dark.jpg";
import pPairingL from "./pPairing-light.jpg";
import pPairingD from "./pPairing-dark.jpg";
import urHomeL from "./urHome-light.jpg";
import urHomeD from "./urHome-dark.jpg";
import urOverviewL from "./urOverview-light.jpg";
import urOverviewD from "./urOverview-dark.jpg";
import urTriggersL from "./urTriggers-light.jpg";
import urTriggersD from "./urTriggers-dark.jpg";
import urFortressL from "./urFortress-light.jpg";
import urFortressD from "./urFortress-dark.jpg";
import urPHomeL from "./urPHome-light.jpg";
import urPHomeD from "./urPHome-dark.jpg";
import urPWeeklyL from "./urPWeekly-light.jpg";
import urPWeeklyD from "./urPWeekly-dark.jpg";

export type Shot = { light: string; dark: string; fillLight: string; fillDark: string };

export const shots = {
  home: { light: homeL, dark: homeD, fillLight: "#ffffff", fillDark: "#0f1825" },
  homeScrolled: { light: homeScrolledL, dark: homeScrolledD, fillLight: "#ffffff", fillDark: "#0f1825" },
  overview: { light: overviewL, dark: overviewD, fillLight: "#ffffff", fillDark: "#0f1825" },
  hardtimes: { light: hardtimesL, dark: hardtimesD, fillLight: "#ffffff", fillDark: "#0f1825" },
  triggers: { light: triggersL, dark: triggersD, fillLight: "#ffffff", fillDark: "#0f1825" },
  screentime: { light: screentimeL, dark: screentimeD, fillLight: "#ffffff", fillDark: "#0f1825" },
  reports: { light: reportsL, dark: reportsD, fillLight: "#ffffff", fillDark: "#0f1825" },
  fortress: { light: fortressL, dark: fortressD, fillLight: "#ffffff", fillDark: "#0f1825" },
  appblocker: { light: appblockerL, dark: appblockerD, fillLight: "#ffffff", fillDark: "#0f1825" },
  reels: { light: reelsL, dark: reelsD, fillLight: "#ffffff", fillDark: "#0f1825" },
  dailylimit: { light: dailylimitL, dark: dailylimitD, fillLight: "#ffffff", fillDark: "#0f1825" },
  partnerPage: { light: partnerPageL, dark: partnerPageD, fillLight: "#ffffff", fillDark: "#0f1825" },
  pHome: { light: pHomeL, dark: pHomeD, fillLight: "#2f6250", fillDark: "#1e5c49" },
  pPermissions: { light: pPermissionsL, dark: pPermissionsD, fillLight: "#2f6250", fillDark: "#1e5c49" },
  pAnalytics: { light: pAnalyticsL, dark: pAnalyticsD, fillLight: "#2f6250", fillDark: "#1e5c49" },
  pWeekly: { light: pWeeklyL, dark: pWeeklyD, fillLight: "#f6f3ec", fillDark: "#0e0e0e" },
  pPairing: { light: pPairingL, dark: pPairingD, fillLight: "#f7f5f1", fillDark: "#0e0e0e" },
  urHome: { light: urHomeL, dark: urHomeD, fillLight: "#ffffff", fillDark: "#0f1825" },
  urOverview: { light: urOverviewL, dark: urOverviewD, fillLight: "#ffffff", fillDark: "#0f1825" },
  urTriggers: { light: urTriggersL, dark: urTriggersD, fillLight: "#ffffff", fillDark: "#0f1825" },
  urFortress: { light: urFortressL, dark: urFortressD, fillLight: "#ffffff", fillDark: "#0f1825" },
  urPHome: { light: urPHomeL, dark: urPHomeD, fillLight: "#2f6250", fillDark: "#1e5c49" },
  urPWeekly: { light: urPWeeklyL, dark: urPWeeklyD, fillLight: "#f6f3ec", fillDark: "#0e0e0e" },
} satisfies Record<string, Shot>;
