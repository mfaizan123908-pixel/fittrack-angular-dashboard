import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideDynamicIcon, LucideLayoutDashboard, LucideDumbbell, LucideChartNoAxesCombined, LucideUtensils, LucideSettings, LucideSearch, LucideBell, LucideChevronDown, LucideFlame, LucideFootprints, LucideClock3, LucideTrendingUp, LucidePlus, LucideArrowUpRight, LucidePlay, LucideMoreHorizontal, LucideCalendarDays, LucideDroplets, LucideHeart, LucideMenu, LucideX, LucideCircleHelp, LucideSparkles } from '@lucide/angular';
@Component({ selector: 'app-root', standalone: true, imports: [CommonModule, FormsModule, LucideDynamicIcon], templateUrl: './app.component.html' })
export class AppComponent {
  readonly icons = { LayoutDashboard: LucideLayoutDashboard, Dumbbell: LucideDumbbell, ChartNoAxesCombined: LucideChartNoAxesCombined, Utensils: LucideUtensils, Settings: LucideSettings, Search: LucideSearch, Bell: LucideBell, ChevronDown: LucideChevronDown, Flame: LucideFlame, Footprints: LucideFootprints, Clock3: LucideClock3, TrendingUp: LucideTrendingUp, Plus: LucidePlus, ArrowUpRight: LucideArrowUpRight, Play: LucidePlay, MoreHorizontal: LucideMoreHorizontal, CalendarDays: LucideCalendarDays, Droplets: LucideDroplets, Heart: LucideHeart, Menu: LucideMenu, X: LucideX, CircleHelp: LucideCircleHelp, Sparkles: LucideSparkles };
  active: string = 'Overview'; mobileOpen = false; period = 'Week'; water = 5; workoutStarted = false; mealLogged = false; notificationsEnabled = true; settingsSaved = false;
  nav = [{name:'Overview',icon:this.icons.LayoutDashboard},{name:'My workouts',icon:this.icons.Dumbbell},{name:'Progress',icon:this.icons.ChartNoAxesCombined},{name:'Nutrition',icon:this.icons.Utensils}];
  days = [{d:'Mon',h:42},{d:'Tue',h:68},{d:'Wed',h:52},{d:'Thu',h:84},{d:'Fri',h:61},{d:'Sat',h:100},{d:'Sun',h:34}];
  workouts = [{name:'Upper body strength',type:'Strength · 45 min',time:'Today, 9:30 AM',color:'lime',initial:'↗'},{name:'Morning run',type:'Cardio · 32 min',time:'Yesterday, 7:15 AM',color:'peach',initial:'⌁'},{name:'Full body mobility',type:'Recovery · 20 min',time:'Mon, 6:00 PM',color:'lavender',initial:'✳'}];
}




