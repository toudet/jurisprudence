import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Share } from '@capacitor/share';

const DAILY_REMINDER_ID = 80401;
const TEST_REMINDER_ID = 80402;

function composantsHeure(heure) {
  const match = /^(\d{2}):(\d{2})$/.exec(heure);
  if (!match) throw new Error('Invalid notification time.');
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) throw new Error('Invalid notification time.');
  return { hour: hours, minute: minutes };
}

async function cancel(id) {
  const pending = await LocalNotifications.getPending();
  const notifications = pending.notifications.filter((notification) => notification.id === id);
  if (notifications.length) {
    await LocalNotifications.cancel({ notifications });
  }
}

window.JurisprudenceNative = Object.freeze({
  isNative: Capacitor.isNativePlatform(),

  async checkNotificationPermission() {
    const permission = await LocalNotifications.checkPermissions();
    return permission.display;
  },

  async requestNotificationPermission() {
    const current = await LocalNotifications.checkPermissions();
    if (current.display === 'granted') return current.display;
    const requested = await LocalNotifications.requestPermissions();
    return requested.display;
  },

  async scheduleDailyReminder(heure) {
    await cancel(DAILY_REMINDER_ID);
    await LocalNotifications.schedule({
      notifications: [{
        id: DAILY_REMINDER_ID,
        title: 'Jurisprudence du jour',
        body: 'Votre rappel quotidien pour découvrir l’arrêt du jour.',
        schedule: { on: composantsHeure(heure) }
      }]
    });
  },

  async cancelDailyReminder() {
    await cancel(DAILY_REMINDER_ID);
  },

  async scheduleTestReminder() {
    await cancel(TEST_REMINDER_ID);
    await LocalNotifications.schedule({
      notifications: [{
        id: TEST_REMINDER_ID,
        title: 'Jurisprudence du jour',
        body: 'Ceci est votre rappel de test.',
        schedule: { at: new Date(Date.now() + 3000) }
      }]
    });
  },

  async openExternal(url) {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') throw new Error('Only HTTPS links can be opened.');
    await Browser.open({ url: parsed.href });
  },

  async shareProgress(text) {
    await Share.share({ title: 'Ma progression — Jurisprudence du jour', text });
  }
});
