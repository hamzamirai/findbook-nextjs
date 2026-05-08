import { LOCALES } from "@/lib/locales";

export default function RootRedirect() {
  const locales = JSON.stringify(LOCALES);
  const script = `(function(){try{var s=${locales};var saved=null;try{saved=localStorage.getItem('findmybook_locale');}catch(e){}if(saved&&s.indexOf(saved)!==-1){window.location.replace('/'+saved+'/');return;}var lang=((navigator.languages&&navigator.languages[0])||navigator.language||'en');var code=(lang+'').toLowerCase().split('-')[0];var locale=s.indexOf(code)!==-1?code:'en';window.location.replace('/'+locale+'/');}catch(e){window.location.replace('/en/');}})();`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
