/* Remembers whether the person picked the girl or the boy look (login page toggle). */
export const getGender = () => { try { return localStorage.getItem('bz_gender') === 'boy' ? 'boy' : 'girl'; } catch { return 'girl'; } };
export const applyGender = (g = getGender()) => { document.documentElement.dataset.gender = g; };
export const setGender = (g) => { try { localStorage.setItem('bz_gender', g); } catch { /* ignore */ } applyGender(g); };
