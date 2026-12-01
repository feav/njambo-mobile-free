import {Injectable} from '@angular/core';

export type CardTheme='normal'|'gold'|'noel';

@Injectable({providedIn:'root'})
export class CardThemeService{
  static readonly storageKey='fafap.card.theme';
  get current():CardTheme{
    let stored=localStorage.getItem(CardThemeService.storageKey);
    if(localStorage.getItem('fafap.card.theme.v3')!=='1'){
      if(stored!=='gold'&&localStorage.getItem('fafap.card.theme.choice.v3')!=='1')stored='noel';
      localStorage.setItem(CardThemeService.storageKey,stored||'noel');
      localStorage.setItem('fafap.card.theme.v3','1');
      stored=stored==='gold'?'gold':'noel';
    }
    return stored==='gold'?'gold':stored==='normal'?'normal':'noel';
  }
  set current(theme:CardTheme){localStorage.setItem(CardThemeService.storageKey,theme);localStorage.setItem('fafap.card.theme.choice.v3','1');localStorage.setItem('fafap.card.theme.v3','1');}
  private get assetTheme():string{return this.current==='gold'?'classic-gold':this.current==='noel'?'noel':'classic';}
  card(rank:string,suit='S'){return `assets/images/themes/${this.assetTheme}/card/${rank}${suit}.webp`;}
  joker(color:'BLACK'|'RED'){const name=color==='RED'?'jocker-blanc':'joker-rnoir';return `assets/images/themes/${this.assetTheme}/card/${name}.${this.current==='noel'?'webp':'png'}`;}
}
