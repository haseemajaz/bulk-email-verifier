/**
 * data.js
 * Static reference data used by the verifier engine.
 * Add or remove entries as needed.
 */

'use strict';

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'guerrillamail.com', 'tempmail.com', 'throwaway.email',
  'yopmail.com', 'trashmail.com', 'sharklasers.com', 'guerrillamailblock.com',
  'grr.la', 'guerrillamail.info', 'spam4.me', '10minutemail.com',
  'fakeinbox.com', 'maildrop.cc', 'dispostable.com', 'getnada.com',
  'mailnesia.com', 'mailnull.com', 'spamgourmet.com', 'trashmail.me',
  'trashmail.net', 'trashmail.org', 'discard.email', 'spam.la',
  'bogusbogus.com', 'getairmail.com', 'spamgourmet.net', 'spamgourmet.org',
  'trashmail.at', 'trashmail.io', 'crap.com', 'anonbox.net',
  'bumpymail.com', 'deadaddress.com', 'despam.it', 'emailondeck.com',
  'filzmail.com', 'hi5.si', 'meltmail.com', 'mohmal.com',
  'notsharingmy.info', 'owlpic.com', 'pookmail.com',
  'putthisinyourspamdatabase.com', 'rklips.com', 'rmqkr.net',
  'safetymail.info', 'shortmail.net', 'spamgob.com', 'super-auswahl.de',
  'tempalias.com', 'tempe-mail.com', 'temporaryforwarding.com',
  'temporaryinbox.com', 'thanks.pp.ua', 'trbvm.com', 'uggsrock.com',
  'unids.com', 'wetrainbayarea.com', 'yetanotherqunit.com',
  'zetmail.com', 'spamfree24.org', 'spamfree24.de', 'spamfree24.eu',
  'spamfree24.info', 'spamfree24.net', 'spamfree.eu', 'spam.la',
  'fakemailgenerator.com', 'mailexpire.com', 'mailfreeonline.com',
  'mailnew.com', 'mailscrap.com', 'mailsiphon.com', 'mailslite.com',
  'mailzilla.com', 'mega.zik.dj', 'moncourrier.fr.nf',
  'monemail.fr.nf', 'monmail.fr.nf'
]);

const ROLE_PREFIXES = new Set([
  'info', 'admin', 'noreply', 'no-reply', 'support', 'help',
  'sales', 'marketing', 'billing', 'abuse', 'postmaster',
  'webmaster', 'hostmaster', 'contact', 'hello', 'team',
  'office', 'service', 'news', 'newsletter', 'enquiries',
  'enquiry', 'jobs', 'careers', 'press', 'media', 'legal',
  'privacy', 'security', 'staff', 'feedback', 'reports',
  'donotreply', 'do-not-reply', 'mailer-daemon', 'mailer',
  'hr', 'recruitment', 'accounts', 'finance', 'it', 'tech',
  'helpdesk', 'ops', 'operations', 'devops', 'sysadmin',
  'root', 'daemon', 'nobody', 'www', 'ftp', 'mail', 'smtp'
]);

const KNOWN_GOOD_DOMAINS = new Set([
  'gmail.com', 'yahoo.com', 'yahoo.co.uk', 'yahoo.co.in',
  'hotmail.com', 'outlook.com', 'live.com', 'msn.com',
  'icloud.com', 'mac.com', 'me.com', 'aol.com',
  'protonmail.com', 'proton.me', 'zoho.com', 'fastmail.com',
  'hushmail.com', 'tutanota.com', 'gmx.com', 'gmx.net',
  'mail.com', 'yandex.com', 'yandex.ru', 'comcast.net',
  'verizon.net', 'att.net', 'sbcglobal.net', 'bellsouth.net',
  'cox.net', 'earthlink.net', 'rediffmail.com', '163.com',
  '126.com', 'qq.com', 'sina.com', 'hey.com',
  'pm.me', 'skiff.com', 'tutamail.com', 'tuta.io'
]);
