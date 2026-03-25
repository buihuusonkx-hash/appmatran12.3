export interface LevelData {
  tenMucDo: string;
  yeuCau: string;
  nlcBiet: string; nlcHieu: string; nlcVd: string;
  dsBiet: string; dsHieu: string; dsVd: string;
  tlnBiet: string; tlnHieu: string; tlnVd: string;
}

export interface Topic {
  id: string;
  tenNoiDung: string;
  soTiet: number;
  mucDos: LevelData[];
}

export interface Chapter {
  id: string;
  tenChuong: string;
  noiDungs: Topic[];
}

export type TabType = 'nhap-lieu' | 'dac-ta' | 'ma-tran';
