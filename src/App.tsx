import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Trash2, 
  FileText, 
  Table as TableIcon, 
  LayoutDashboard, 
  Download, 
  Wand2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Chapter, Topic, LevelData, TabType } from './types';

const DEFAULT_LEVELS = (): LevelData[] => [
  { tenMucDo: 'Nhận biết', yeuCau: '', nlcBiet: '', nlcHieu: '', nlcVd: '', dsBiet: '', dsHieu: '', dsVd: '', tlnBiet: '', tlnHieu: '', tlnVd: '' },
  { tenMucDo: 'Thông hiểu', yeuCau: '', nlcBiet: '', nlcHieu: '', nlcVd: '', dsBiet: '', dsHieu: '', dsVd: '', tlnBiet: '', tlnHieu: '', tlnVd: '' },
  { tenMucDo: 'Vận dụng', yeuCau: '', nlcBiet: '', nlcHieu: '', nlcVd: '', dsBiet: '', dsHieu: '', dsVd: '', tlnBiet: '', tlnHieu: '', tlnVd: '' }
];

// DỮ LIỆU CHUẨN THEO CT GDPT 2018 (SÁCH CÁNH DIỀU)
const CURRICULUM_DATA: Record<string, Record<string, { nhanBiet: string, thongHieu: string, vanDung: string }>> = {
  "Chương VI. Một số yếu tố của xác suất": {
    "Xác suất có điều kiện": {
      nhanBiet: "- Nhận biết được khái niệm xác suất có điều kiện.",
      thongHieu: "- Tính được xác suất có điều kiện trong những trường hợp đơn giản.\n- Nhận biết được hai biến cố độc lập.",
      vanDung: "- Giải quyết được một số bài toán thực tế có sử dụng xác suất có điều kiện."
    },
    "Xác suất toàn phần": {
      nhanBiet: "- Nhận biết được công thức xác suất toàn phần.\n- Nhận biết được công thức Bayes.",
      thongHieu: "- Vận dụng được công thức xác suất toàn phần và công thức Bayes để tính toán xác suất trong các bài toán đơn giản.",
      vanDung: "- Giải quyết được một số bài toán thực tiễn gắn với công thức xác suất toàn phần và công thức Bayes."
    }
  },
  "Chương I. Nguyên hàm, tích phân": {
    "Nguyên hàm": {
      nhanBiet: "- Nhận biết được khái niệm nguyên hàm của một hàm số.\n- Nhận biết được bảng nguyên hàm cơ bản.",
      thongHieu: "- Tính được nguyên hàm trong những trường hợp đơn giản.",
      vanDung: "- Giải quyết bài toán thực tiễn gắn với nguyên hàm."
    },
    "Tích phân": {
      nhanBiet: "- Nhận biết được khái niệm và tính chất của tích phân.",
      thongHieu: "- Tính được tích phân bằng bảng nguyên hàm và tính chất.",
      vanDung: "- Sử dụng phương pháp đổi biến, từng phần.\n- Ứng dụng tích phân giải quyết bài toán thực tế."
    },
    "Ứng dụng hình học của tích phân": {
      nhanBiet: "- Nhận biết được công thức tính diện tích hình phẳng, thể tích khối tròn xoay bằng tích phân.",
      thongHieu: "- Tính được diện tích hình phẳng giới hạn bởi các đường đồ thị.\n- Tính được thể tích vật thể tròn xoay.",
      vanDung: "- Giải quyết được một số vấn đề thực tiễn gắn với ứng dụng hình học của tích phân (ví dụ: tính thể tích, diện tích các hình phức tạp)."
    }
  },
  "Phương pháp toạ độ trong không gian": {
    "Phương trình mặt phẳng": {
      nhanBiet: "- Nhận biết được vectơ pháp tuyến của mặt phẳng.\n- Nhận biết được phương trình tổng quát của mặt phẳng.",
      thongHieu: "- Lập được phương trình mặt phẳng đi qua một điểm và biết một vectơ pháp tuyến.\n- Thiết lập được điều kiện hai mặt phẳng song song, vuông góc.\n- Tính được khoảng cách từ một điểm đến một mặt phẳng.",
      vanDung: "- Vận dụng được kiến thức về phương trình mặt phẳng để giải quyết một số bài toán hình học và bài toán thực tiễn."
    },
    "Phương trình đường thẳng": {
      nhanBiet: "- Nhận biết được vectơ chỉ phương của đường thẳng.\n- Nhận biết được phương trình tham số và phương trình chính tắc của đường thẳng.",
      thongHieu: "- Lập được phương trình đường thẳng đi qua một điểm và biết một vectơ chỉ phương.\n- Vận dụng được phương trình đường thẳng để xét vị trí tương đối giữa hai đường thẳng, đường thẳng và mặt phẳng.",
      vanDung: "- Tính được góc, khoảng cách giữa các đối tượng trong không gian.\n- Vận dụng được kiến thức về phương trình đường thẳng để giải quyết một số bài toán thực tiễn."
    },
    "Phương trình mặt cầu": {
      nhanBiet: "- Nhận biết được phương trình mặt cầu.\n- Xác định được tâm và bán kính mặt cầu khi biết phương trình.",
      thongHieu: "- Lập được phương trình mặt cầu khi biết tâm và bán kính, hoặc biết đường kính.",
      vanDung: "- Giải quyết một số bài toán liên quan đến mặt cầu, vị trí tương đối giữa mặt phẳng và mặt cầu."
    }
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('nhap-lieu');
  const [danhSachChuong, setDanhSachChuong] = useState<Chapter[]>([
    {
      id: crypto.randomUUID(),
      tenChuong: '',
      noiDungs: [
        {
          id: crypto.randomUUID(),
          tenNoiDung: '',
          soTiet: 5,
          mucDos: DEFAULT_LEVELS()
        }
      ]
    }
  ]);

  // --- Handlers ---
  const themChuong = () => {
    setDanhSachChuong([...danhSachChuong, {
      id: crypto.randomUUID(),
      tenChuong: '',
      noiDungs: [{ id: crypto.randomUUID(), tenNoiDung: '', soTiet: 5, mucDos: DEFAULT_LEVELS() }]
    }]);
  };

  const xoaChuong = (id: string) => {
    if (confirm('Bạn có chắc muốn xóa chương này?')) {
      setDanhSachChuong(danhSachChuong.filter(c => c.id !== id));
    }
  };

  const capNhatChuong = (id: string, ten: string) => {
    setDanhSachChuong(danhSachChuong.map(c => c.id === id ? { ...c, tenChuong: ten } : c));
  };

  const themNoiDung = (chuongId: string) => {
    setDanhSachChuong(danhSachChuong.map(c => {
      if (c.id === chuongId) {
        return {
          ...c,
          noiDungs: [...c.noiDungs, { id: crypto.randomUUID(), tenNoiDung: '', soTiet: 5, mucDos: DEFAULT_LEVELS() }]
        };
      }
      return c;
    }));
  };

  const xoaNoiDung = (chuongId: string, ndId: string) => {
    if (confirm('Bạn có chắc muốn xóa nội dung này?')) {
      setDanhSachChuong(danhSachChuong.map(c => {
        if (c.id === chuongId) {
          return { ...c, noiDungs: c.noiDungs.filter(nd => nd.id !== ndId) };
        }
        return c;
      }));
    }
  };

  const capNhatNoiDung = (chuongId: string, ndId: string, field: keyof Topic, value: any) => {
    setDanhSachChuong(danhSachChuong.map(c => {
      if (c.id === chuongId) {
        return {
          ...c,
          noiDungs: c.noiDungs.map(nd => nd.id === ndId ? { ...nd, [field]: value } : nd)
        };
      }
      return c;
    }));
  };

  const handleNoiDungChange = (chuongId: string, ndId: string, selectedName: string) => {
    setDanhSachChuong(danhSachChuong.map(c => {
      if (c.id === chuongId) {
        return {
          ...c,
          noiDungs: c.noiDungs.map(nd => {
            if (nd.id === ndId) {
              const updatedNd = { ...nd, tenNoiDung: selectedName };
              
              // Tự động tìm Yêu cầu cần đạt từ Data mẫu (Cấu trúc Object mới)
              const chuongData = CURRICULUM_DATA[c.tenChuong];
              if (chuongData && chuongData[selectedName]) {
                const yc = chuongData[selectedName];
                updatedNd.mucDos = [
                  { ...nd.mucDos[0], yeuCau: yc.nhanBiet || '' },
                  { ...nd.mucDos[1], yeuCau: yc.thongHieu || '' },
                  { ...nd.mucDos[2], yeuCau: yc.vanDung || '' }
                ];
              } else {
                // Nếu chọn "Khác", làm trống để tự nhập
                updatedNd.mucDos = nd.mucDos.map(md => ({ ...md, yeuCau: '' }));
              }
              
              return updatedNd;
            }
            return nd;
          })
        };
      }
      return c;
    }));
  };

  const capNhatMucDo = (chuongId: string, ndId: string, mucDoIndex: number, field: keyof LevelData, value: string) => {
    setDanhSachChuong(danhSachChuong.map(c => {
      if (c.id === chuongId) {
        return {
          ...c,
          noiDungs: c.noiDungs.map(nd => {
            if (nd.id === ndId) {
              const newMucDos = [...nd.mucDos];
              newMucDos[mucDoIndex] = { ...newMucDos[mucDoIndex], [field]: value };
              return { ...nd, mucDos: newMucDos };
            }
            return nd;
          })
        };
      }
      return c;
    }));
  };

  // --- Auto Fill Logic ---
  const distributeProportional = (totalItems: number, weights: number[]) => {
    if (weights.length === 0) return [];
    const sumW = weights.reduce((a, b) => a + b, 0);
    if (sumW === 0) return weights.map(() => 0);
    
    let result = weights.map(w => Math.floor(totalItems * w / sumW));
    let remainders = weights.map((w, i) => ({ idx: i, rem: (totalItems * w / sumW) - result[i] }));
    let remaining = totalItems - result.reduce((a, b) => a + b, 0);
    
    remainders.sort((a, b) => b.rem - a.rem);
    for (let i = 0; i < remaining; i++) result[remainders[i].idx]++;
    return result;
  };

  const tuDongChiaCauHoi = () => {
    const allTopics: { chuongId: string, ndId: string, soTiet: number }[] = [];
    danhSachChuong.forEach(c => {
      c.noiDungs.forEach(nd => {
        allTopics.push({ chuongId: c.id, ndId: nd.id, soTiet: nd.soTiet });
      });
    });

    if (allTopics.length === 0) return;

    const periodsArr = allTopics.map(t => t.soTiet);
    const nlcTotals = distributeProportional(12, periodsArr);
    const dsTotals = distributeProportional(16, periodsArr);
    const tlnTotals = distributeProportional(6, periodsArr);
    const levelWeights = [3, 4, 3]; // Biết 30% - Hiểu 40% - VD 30%

    const newDanhSach = [...danhSachChuong];
    allTopics.forEach((topic, i) => {
      const nlcLevels = distributeProportional(nlcTotals[i], levelWeights);
      const dsLevels = distributeProportional(dsTotals[i], levelWeights);
      const tlnLevels = distributeProportional(tlnTotals[i], levelWeights);

      const cIdx = newDanhSach.findIndex(c => c.id === topic.chuongId);
      const ndIdx = newDanhSach[cIdx].noiDungs.findIndex(nd => nd.id === topic.ndId);
      
      const newMucDos = [...newDanhSach[cIdx].noiDungs[ndIdx].mucDos];
      
      // Level 0: Nhận biết
      newMucDos[0].nlcBiet = nlcLevels[0].toString() || '';
      newMucDos[0].dsBiet = dsLevels[0].toString() || '';
      newMucDos[0].tlnBiet = tlnLevels[0].toString() || '';

      // Level 1: Thông hiểu
      newMucDos[1].nlcHieu = nlcLevels[1].toString() || '';
      newMucDos[1].dsHieu = dsLevels[1].toString() || '';
      newMucDos[1].tlnHieu = tlnLevels[1].toString() || '';

      // Level 2: Vận dụng
      newMucDos[2].nlcVd = nlcLevels[2].toString() || '';
      newMucDos[2].dsVd = dsLevels[2].toString() || '';
      newMucDos[2].tlnVd = tlnLevels[2].toString() || '';

      newDanhSach[cIdx].noiDungs[ndIdx].mucDos = newMucDos;
    });

    setDanhSachChuong(newDanhSach);
    alert('Đã tự động chia câu hỏi dựa trên số tiết!');
  };

  // --- Export Logic ---
  const exportToWord = () => {
    const table = document.getElementById('matrix-table-export');
    if (!table) return;

    const style = `
      <style>
        table { border-collapse: collapse; width: 100%; font-family: 'Times New Roman', serif; font-size: 11pt; }
        th, td { border: 1pt solid black; padding: 4pt; text-align: center; vertical-align: middle; }
        th { font-weight: bold; background-color: #f2f2f2; }
        .topic-group { font-weight: bold; text-align: left; background-color: #e6e6e6; }
        .topic-item { text-align: left; }
      </style>
    `;

    const preHtml = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>Ma Tran De Thi</title>${style}</head><body>
    <h2 style="text-align: center; font-family: 'Times New Roman', serif;">MA TRẬN ĐỀ KIỂM TRA TOÁN 12</h2>`;
    const postHtml = "</body></html>";
    const html = preHtml + table.outerHTML + postHtml;

    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = 'MaTran_Toan12.doc';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  // --- Helpers ---
  const tinhSoDongCuaChuong = (chuong: Chapter) => {
    return chuong.noiDungs.reduce((acc, nd) => acc + nd.mucDos.length, 0);
  };

  const totals = useMemo(() => {
    const res = {
      nlcB: 0, nlcH: 0, nlcV: 0,
      dsB: 0, dsH: 0, dsV: 0,
      tlnB: 0, tlnH: 0, tlnV: 0
    };
    danhSachChuong.forEach(c => {
      c.noiDungs.forEach(nd => {
        nd.mucDos.forEach(md => {
          res.nlcB += parseInt(md.nlcBiet) || 0;
          res.nlcH += parseInt(md.nlcHieu) || 0;
          res.nlcV += parseInt(md.nlcVd) || 0;
          res.dsB += parseInt(md.dsBiet) || 0;
          res.dsH += parseInt(md.dsHieu) || 0;
          res.dsV += parseInt(md.dsVd) || 0;
          res.tlnB += parseInt(md.tlnBiet) || 0;
          res.tlnH += parseInt(md.tlnHieu) || 0;
          res.tlnV += parseInt(md.tlnVd) || 0;
        });
      });
    });
    return res;
  }, [danhSachChuong]);

  const grandTotal = totals.nlcB + totals.nlcH + totals.nlcV + totals.dsB + totals.dsH + totals.dsV + totals.tlnB + totals.tlnH + totals.tlnV;

  return (
    <div className="min-h-screen p-4 md:p-8 transition-colors duration-500">
      <div className="max-w-[1440px] mx-auto">
        <header className="mb-12 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-4 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest shadow-sm"
          >
            Smarter Education Tools
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-900">
              Math Matrix Pro
            </span>
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            Hệ thống chuyên dụng tối ưu hóa quy trình xây dựng ma trận và đặc tả đề kiểm tra môn Toán
          </p>
          
          {/* Decorative element */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/10 blur-[100px] rounded-full -z-10" />
        </header>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <TabButton 
            active={activeTab === 'nhap-lieu'} 
            onClick={() => setActiveTab('nhap-lieu')}
            icon={<LayoutDashboard size={20} />}
            label="Nhập liệu & Cấu trúc"
            accent="blue"
          />
          <TabButton 
            active={activeTab === 'dac-ta'} 
            onClick={() => setActiveTab('dac-ta')}
            icon={<FileText size={20} />}
            label="Bảng Đặc tả Đề"
            accent="indigo"
          />
          <TabButton 
            active={activeTab === 'ma-tran'} 
            onClick={() => setActiveTab('ma-tran')}
            icon={<TableIcon size={20} />}
            label="Ma trận Tổng hợp"
            accent="violet"
          />
        </div>

        <main className="glass ring-1 ring-slate-200/50 rounded-3xl overflow-hidden min-h-[600px]">
          <AnimatePresence mode="wait">
            {activeTab === 'nhap-lieu' && (
              <motion.div 
                key="nhap-lieu"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">Cấu trúc Nội dung</h2>
                    <p className="text-slate-500 text-sm">Quản lý các chương, chủ đề và phân bổ câu hỏi</p>
                  </div>
                  <button 
                    onClick={tuDongChiaCauHoi}
                    className="btn-hover flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 font-bold text-sm"
                  >
                    <Wand2 size={18} />
                    Tự động chia câu hỏi
                  </button>
                </div>

                <div className="space-y-8">
                  {danhSachChuong.map((chuong, cIndex) => (
                    <motion.div 
                      key={chuong.id} 
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="border border-slate-200 rounded-2xl overflow-hidden bg-white/40 shadow-sm"
                    >
                      <div className="bg-slate-100/50 px-6 py-4 flex items-center justify-between border-b border-slate-200/60 backdrop-blur-sm">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black shadow-lg">
                            {cIndex + 1}
                          </div>
                          <div className="flex-1 flex gap-2">
                            <select 
                              value={CURRICULUM_DATA[chuong.tenChuong] ? chuong.tenChuong : (chuong.tenChuong ? 'Khác' : '')}
                              onChange={(e) => {
                                if (e.target.value === 'Khác') {
                                  capNhatChuong(chuong.id, '');
                                } else {
                                  capNhatChuong(chuong.id, e.target.value);
                                }
                              }}
                              className="w-1/2 p-2 rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm font-bold text-slate-800 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                            >
                              <option value="">-- Chọn Chương / Chủ đề --</option>
                              {Object.keys(CURRICULUM_DATA).map((c, i) => <option key={i} value={c}>{c}</option>)}
                              <option value="Khác">Tự nhập chương khác...</option>
                            </select>
                            {( !CURRICULUM_DATA[chuong.tenChuong] || chuong.tenChuong === '' ) && (
                               <input 
                                 value={chuong.tenChuong}
                                 onChange={(e) => capNhatChuong(chuong.id, e.target.value)}
                                 placeholder="Nhập tên chương..." 
                                 className="flex-1 p-2 rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm font-bold text-slate-800"
                               />
                            )}
                          </div>
                        </div>
                        <button 
                          onClick={() => xoaChuong(chuong.id)}
                          className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>

                      <div className="p-4 space-y-6">
                        {chuong.noiDungs.map((nd, nIndex) => (
                          <div key={nd.id} className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-4 flex-1">
                                <div className="flex-1">
                                  <label className="text-[10px] font-bold uppercase text-slate-400 mb-1 block">Tên nội dung</label>
                                  <div className="flex gap-2">
                                    <select 
                                      value={CURRICULUM_DATA[chuong.tenChuong] && CURRICULUM_DATA[chuong.tenChuong][nd.tenNoiDung] ? nd.tenNoiDung : (nd.tenNoiDung ? 'Khác' : '')}
                                      onChange={(e) => handleNoiDungChange(chuong.id, nd.id, e.target.value === 'Khác' ? '' : e.target.value)}
                                      className="flex-1 p-1.5 rounded-lg border border-slate-200 bg-white/50 text-slate-700 font-medium text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                                    >
                                      <option value="">-- Chọn nội dung --</option>
                                      {CURRICULUM_DATA[chuong.tenChuong] && Object.keys(CURRICULUM_DATA[chuong.tenChuong]).map((n, i) => (
                                        <option key={i} value={n}>{n}</option>
                                      ))}
                                      <option value="Khác">Tự nhập nội dung khác...</option>
                                    </select>
                                    {( (!CURRICULUM_DATA[chuong.tenChuong] || !CURRICULUM_DATA[chuong.tenChuong][nd.tenNoiDung]) || nd.tenNoiDung === '' ) && (
                                       <input 
                                         value={nd.tenNoiDung}
                                         onChange={(e) => handleNoiDungChange(chuong.id, nd.id, e.target.value)}
                                         placeholder="Nhập tên..." 
                                         className="w-32 border-b border-slate-200 focus:border-blue-500 focus:ring-0 p-1 text-slate-700 font-medium text-sm"
                                       />
                                    )}
                                  </div>
                                </div>
                                <div className="w-24">
                                  <label className="text-[10px] font-bold uppercase text-slate-400 mb-1 block">Số tiết</label>
                                  <input 
                                    type="number"
                                    value={nd.soTiet}
                                    onChange={(e) => capNhatNoiDung(chuong.id, nd.id, 'soTiet', parseInt(e.target.value) || 0)}
                                    className="w-full border-b border-slate-200 focus:border-blue-500 focus:ring-0 p-1 text-slate-700 text-center"
                                  />
                                </div>
                              </div>
                              <button 
                                onClick={() => xoaNoiDung(chuong.id, nd.id)}
                                className="text-slate-300 hover:text-red-400 transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                              {nd.mucDos.map((md, mIndex) => (
                                <div key={mIndex} className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                  <h4 className={`text-xs font-bold uppercase mb-3 text-center ${
                                    mIndex === 0 ? 'text-emerald-600' : mIndex === 1 ? 'text-amber-600' : 'text-rose-600'
                                  }`}>
                                    {md.tenMucDo}
                                  </h4>
                                  
                                  <div className="mb-3">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Yêu cầu cần đạt</label>
                                    <textarea 
                                      value={md.yeuCau}
                                      onChange={(e) => capNhatMucDo(chuong.id, nd.id, mIndex, 'yeuCau', e.target.value)}
                                      rows={3}
                                      className="w-full text-xs p-2 border border-slate-200 rounded bg-white focus:ring-1 focus:ring-blue-500"
                                      placeholder="- Nhận biết được...&#10;- Hiểu được..."
                                    />
                                  </div>

                                  <div className="space-y-2">
                                    <QuestionInputGroup 
                                      label="Nhiều lựa chọn" 
                                      bgColor="bg-blue-50" 
                                      values={[md.nlcBiet, md.nlcHieu, md.nlcVd]}
                                      onChange={(idx, val) => capNhatMucDo(chuong.id, nd.id, mIndex, idx === 0 ? 'nlcBiet' : idx === 1 ? 'nlcHieu' : 'nlcVd', val)}
                                    />
                                    <QuestionInputGroup 
                                      label="Đúng - Sai" 
                                      bgColor="bg-emerald-50" 
                                      values={[md.dsBiet, md.dsHieu, md.dsVd]}
                                      onChange={(idx, val) => capNhatMucDo(chuong.id, nd.id, mIndex, idx === 0 ? 'dsBiet' : idx === 1 ? 'dsHieu' : 'dsVd', val)}
                                    />
                                    <QuestionInputGroup 
                                      label="Trả lời ngắn" 
                                      bgColor="bg-amber-50" 
                                      values={[md.tlnBiet, md.tlnHieu, md.tlnVd]}
                                      onChange={(idx, val) => capNhatMucDo(chuong.id, nd.id, mIndex, idx === 0 ? 'tlnBiet' : idx === 1 ? 'tlnHieu' : 'tlnVd', val)}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                        
                        <button 
                          onClick={() => themNoiDung(chuong.id)}
                          className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:text-blue-500 hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 font-semibold text-sm"
                        >
                          <Plus size={18} />
                          Thêm Nội dung vào Chương này
                        </button>
                      </div>
                  </motion.div>
                ))}

                <motion.button 
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={themChuong}
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl hover:bg-black transition-all flex items-center justify-center gap-3 font-black text-lg shadow-xl shadow-slate-200"
                >
                  <Plus size={24} />
                  THÊM CHƯƠNG MỚI
                </motion.button>
              </div>
            </motion.div>
          )}

            {activeTab === 'dac-ta' && (
              <motion.div 
                key="dac-ta"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="p-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">Bảng Đặc tả Đề thi</h2>
                    <p className="text-slate-500 text-sm">Chi tiết yêu cầu cần đạt và cấu trúc câu hỏi</p>
                  </div>
                  <button 
                    onClick={() => window.print()}
                    className="btn-hover flex items-center gap-2 px-6 py-3 bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm font-bold text-sm"
                  >
                    <Download size={18} />
                    In bảng đặc tả (PDF)
                  </button>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200/60 shadow-inner bg-white/50 backdrop-blur-sm">
                  <table className="w-full border-collapse min-w-[1200px] text-sm">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-bold">
                        <th className="border border-slate-300 p-2" rowSpan={3}>TT</th>
                        <th className="border border-slate-300 p-2" rowSpan={3}>Chương / Chủ đề</th>
                        <th className="border border-slate-300 p-2" rowSpan={3}>Nội dung</th>
                        <th className="border border-slate-300 p-2" rowSpan={3}>Mức độ</th>
                        <th className="border border-slate-300 p-2 w-[300px]" rowSpan={3}>Yêu cầu cần đạt</th>
                        <th className="border border-slate-300 p-2" colSpan={9}>Số câu hỏi theo định dạng</th>
                      </tr>
                      <tr className="bg-slate-50 text-slate-600 font-bold">
                        <th className="border border-slate-300 p-2" colSpan={3}>Nhiều lựa chọn</th>
                        <th className="border border-slate-300 p-2" colSpan={3}>Đúng – Sai (ý)</th>
                        <th className="border border-slate-300 p-2" colSpan={3}>Trả lời ngắn</th>
                      </tr>
                      <tr className="bg-slate-50 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                        <th className="border border-slate-300 p-1">Biết</th><th className="border border-slate-300 p-1">Hiểu</th><th className="border border-slate-300 p-1">VD</th>
                        <th className="border border-slate-300 p-1">Biết</th><th className="border border-slate-300 p-1">Hiểu</th><th className="border border-slate-300 p-1">VD</th>
                        <th className="border border-slate-300 p-1">Biết</th><th className="border border-slate-300 p-1">Hiểu</th><th className="border border-slate-300 p-1">VD</th>
                      </tr>
                    </thead>
                    <tbody>
                      {danhSachChuong.map((chuong, cIndex) => (
                        <React.Fragment key={chuong.id}>
                          {chuong.noiDungs.map((nd, nIndex) => (
                            <React.Fragment key={nd.id}>
                              {nd.mucDos.map((md, mIndex) => (
                                <tr key={mIndex} className="hover:bg-slate-50/50 transition-colors">
                                  {nIndex === 0 && mIndex === 0 && (
                                    <td rowSpan={tinhSoDongCuaChuong(chuong)} className="border border-slate-300 p-2 text-center font-bold bg-slate-50/50">
                                      {cIndex + 1}
                                    </td>
                                  )}
                                  {nIndex === 0 && mIndex === 0 && (
                                    <td rowSpan={tinhSoDongCuaChuong(chuong)} className="border border-slate-300 p-2 font-bold bg-slate-50/50">
                                      {chuong.tenChuong}
                                    </td>
                                  )}
                                  
                                  {mIndex === 0 && (
                                    <td rowSpan={nd.mucDos.length} className="border border-slate-300 p-2 font-medium">
                                      {nd.tenNoiDung}
                                    </td>
                                  )}

                                  <td className={`border border-slate-300 p-2 italic font-medium ${
                                    mIndex === 0 ? 'text-emerald-700' : mIndex === 1 ? 'text-amber-700' : 'text-rose-700'
                                  }`}>
                                    {md.tenMucDo}
                                  </td>
                                  <td className="border border-slate-300 p-2 whitespace-pre-line text-slate-600 leading-relaxed">
                                    {md.yeuCau || '---'}
                                  </td>
                                  
                                  <td className="border border-slate-300 p-2 text-center font-mono">{md.nlcBiet}</td>
                                  <td className="border border-slate-300 p-2 text-center font-mono">{md.nlcHieu}</td>
                                  <td className="border border-slate-300 p-2 text-center font-mono">{md.nlcVd}</td>
                                  <td className="border border-slate-300 p-2 text-center font-mono">{md.dsBiet}</td>
                                  <td className="border border-slate-300 p-2 text-center font-mono">{md.dsHieu}</td>
                                  <td className="border border-slate-300 p-2 text-center font-mono">{md.dsVd}</td>
                                  <td className="border border-slate-300 p-2 text-center font-mono">{md.tlnBiet}</td>
                                  <td className="border border-slate-300 p-2 text-center font-mono">{md.tlnHieu}</td>
                                  <td className="border border-slate-300 p-2 text-center font-mono">{md.tlnVd}</td>
                                </tr>
                              ))}
                            </React.Fragment>
                          ))}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'ma-tran' && (
              <motion.div 
                key="ma-tran"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="p-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">Ma trận Tổng hợp</h2>
                    <p className="text-slate-500 text-sm">Thống kê số lượng câu hỏi và tỷ lệ điểm số</p>
                  </div>
                  <button 
                    onClick={exportToWord}
                    className="btn-hover flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 font-bold text-sm"
                  >
                    <Download size={18} />
                    Xuất file Word (.doc)
                  </button>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200/60 shadow-inner bg-white/50 backdrop-blur-sm mb-12">
                  <table id="matrix-table-export" className="w-full border-collapse min-w-[1000px] text-sm">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-bold">
                        <th className="border border-slate-300 p-2" rowSpan={2}>Chủ đề / Đơn vị kiến thức</th>
                        <th className="border border-slate-300 p-2" colSpan={3}>Nhiều lựa chọn</th>
                        <th className="border border-slate-300 p-2" colSpan={3}>Đúng - Sai (ý)</th>
                        <th className="border border-slate-300 p-2" colSpan={3}>Trả lời ngắn</th>
                        <th className="border border-slate-300 p-2" colSpan={4}>Tổng số câu/ý</th>
                      </tr>
                      <tr className="bg-slate-50 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                        <th className="border border-slate-300 p-1">Biết</th><th className="border border-slate-300 p-1">Hiểu</th><th className="border border-slate-300 p-1">VD</th>
                        <th className="border border-slate-300 p-1">Biết</th><th className="border border-slate-300 p-1">Hiểu</th><th className="border border-slate-300 p-1">VD</th>
                        <th className="border border-slate-300 p-1">Biết</th><th className="border border-slate-300 p-1">Hiểu</th><th className="border border-slate-300 p-1">VD</th>
                        <th className="border border-slate-300 p-1">Biết</th><th className="border border-slate-300 p-1">Hiểu</th><th className="border border-slate-300 p-1">VD</th>
                        <th className="border border-slate-300 p-1 bg-slate-200 text-slate-800">Tổng</th>
                      </tr>
                    </thead>
                    <tbody>
                      {danhSachChuong.map(chuong => (
                        <React.Fragment key={chuong.id}>
                          <tr className="bg-slate-50/80 font-bold">
                            <td className="border border-slate-300 p-2 text-left" colSpan={14}>{chuong.tenChuong}</td>
                          </tr>
                          {chuong.noiDungs.map(nd => {
                            const rowTotals = {
                              nlcB: nd.mucDos.reduce((a, m) => a + (parseInt(m.nlcBiet) || 0), 0),
                              nlcH: nd.mucDos.reduce((a, m) => a + (parseInt(m.nlcHieu) || 0), 0),
                              nlcV: nd.mucDos.reduce((a, m) => a + (parseInt(m.nlcVd) || 0), 0),
                              dsB: nd.mucDos.reduce((a, m) => a + (parseInt(m.dsBiet) || 0), 0),
                              dsH: nd.mucDos.reduce((a, m) => a + (parseInt(m.dsHieu) || 0), 0),
                              dsV: nd.mucDos.reduce((a, m) => a + (parseInt(m.dsVd) || 0), 0),
                              tlnB: nd.mucDos.reduce((a, m) => a + (parseInt(m.tlnBiet) || 0), 0),
                              tlnH: nd.mucDos.reduce((a, m) => a + (parseInt(m.tlnHieu) || 0), 0),
                              tlnV: nd.mucDos.reduce((a, m) => a + (parseInt(m.tlnVd) || 0), 0),
                            };
                            const totalB = rowTotals.nlcB + rowTotals.dsB + rowTotals.tlnB;
                            const totalH = rowTotals.nlcH + rowTotals.dsH + rowTotals.tlnH;
                            const totalV = rowTotals.nlcV + rowTotals.dsV + rowTotals.tlnV;
                            const totalRow = totalB + totalH + totalV;

                            return (
                              <tr key={nd.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="border border-slate-300 p-2 text-left pl-6">{nd.tenNoiDung}</td>
                                <td className="border border-slate-300 p-2 text-center">{rowTotals.nlcB || ''}</td>
                                <td className="border border-slate-300 p-2 text-center">{rowTotals.nlcH || ''}</td>
                                <td className="border border-slate-300 p-2 text-center">{rowTotals.nlcV || ''}</td>
                                <td className="border border-slate-300 p-2 text-center">{rowTotals.dsB || ''}</td>
                                <td className="border border-slate-300 p-2 text-center">{rowTotals.dsH || ''}</td>
                                <td className="border border-slate-300 p-2 text-center">{rowTotals.dsV || ''}</td>
                                <td className="border border-slate-300 p-2 text-center">{rowTotals.tlnB || ''}</td>
                                <td className="border border-slate-300 p-2 text-center">{rowTotals.tlnH || ''}</td>
                                <td className="border border-slate-300 p-2 text-center">{rowTotals.tlnV || ''}</td>
                                <td className="border border-slate-300 p-2 text-center font-semibold">{totalB || ''}</td>
                                <td className="border border-slate-300 p-2 text-center font-semibold">{totalH || ''}</td>
                                <td className="border border-slate-300 p-2 text-center font-semibold">{totalV || ''}</td>
                                <td className="border border-slate-300 p-2 text-center font-bold bg-slate-50">{totalRow || ''}</td>
                              </tr>
                            );
                          })}
                        </React.Fragment>
                      ))}
                    </tbody>
                    <tfoot className="bg-slate-800 text-white font-bold">
                      <tr>
                        <td className="border border-slate-700 p-3 text-right">TỔNG CỘNG</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.nlcB}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.nlcH}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.nlcV}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.dsB}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.dsH}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.dsV}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.tlnB}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.tlnH}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.tlnV}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.nlcB + totals.dsB + totals.tlnB}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.nlcH + totals.dsH + totals.tlnH}</td>
                        <td className="border border-slate-700 p-2 text-center">{totals.nlcV + totals.dsV + totals.tlnV}</td>
                        <td className="border border-slate-700 p-2 text-center text-lg bg-slate-900">{grandTotal}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Status Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <StatusCard 
                    label="Nhiều lựa chọn" 
                    current={totals.nlcB + totals.nlcH + totals.nlcV} 
                    target={12} 
                    unit="câu"
                    color="blue"
                  />
                  <StatusCard 
                    label="Đúng - Sai" 
                    current={totals.dsB + totals.dsH + totals.dsV} 
                    target={16} 
                    unit="ý (4 câu)"
                    color="emerald"
                  />
                  <StatusCard 
                    label="Trả lời ngắn" 
                    current={totals.tlnB + totals.tlnH + totals.tlnV} 
                    target={6} 
                    unit="câu"
                    color="amber"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-12 text-center text-slate-400 text-sm pb-8">
          &copy; 2026 Math Matrix Pro - Công cụ hỗ trợ giáo dục thông minh
        </footer>
      </div>
    </div>
  );
}

// --- Sub-components ---

function TabButton({ active, onClick, icon, label, accent }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, accent: 'blue' | 'indigo' | 'violet' }) {
  const themes = {
    blue: {
      active: 'bg-blue-600 text-white shadow-xl shadow-blue-200 ring-4 ring-blue-50',
      inactive: 'bg-white/50 text-slate-600 hover:bg-white hover:text-blue-600 border border-slate-200'
    },
    indigo: {
      active: 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 ring-4 ring-indigo-50',
      inactive: 'bg-white/50 text-slate-600 hover:bg-white hover:text-indigo-600 border border-slate-200'
    },
    violet: {
      active: 'bg-violet-600 text-white shadow-xl shadow-violet-200 ring-4 ring-violet-50',
      inactive: 'bg-white/50 text-slate-600 hover:bg-white hover:text-violet-600 border border-slate-200'
    }
  };

  return (
    <button 
      onClick={onClick}
      className={`btn-hover flex items-center gap-3 px-8 py-4 rounded-2xl font-black transition-all duration-300 ${active ? themes[accent].active : themes[accent].inactive}`}
    >
      <span className={active ? 'scale-110 transition-transform' : ''}>{icon}</span>
      <span className="tracking-tight">{label}</span>
      {active && (
        <motion.div 
          layoutId="activeTab"
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-white rounded-full"
        />
      )}
    </button>
  );
}

function QuestionInputGroup({ label, bgColor, values, onChange }: { label: string, bgColor: string, values: string[], onChange: (idx: number, val: string) => void }) {
  return (
    <div className={`${bgColor} p-2 rounded-lg border border-slate-200/50`}>
      <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1 text-center">{label}</span>
      <div className="grid grid-cols-3 gap-1">
        {values.map((v, i) => (
          <input 
            key={i}
            value={v}
            onChange={(e) => onChange(i, e.target.value)}
            placeholder={i === 0 ? 'B' : i === 1 ? 'H' : 'V'}
            className="w-full p-1 text-center text-xs border border-slate-200 rounded bg-white focus:ring-1 focus:ring-blue-500 font-mono"
          />
        ))}
      </div>
    </div>
  );
}

function StatusCard({ label, current, target, unit, color }: { label: string, current: number, target: number, unit: string, color: 'blue' | 'emerald' | 'amber' }) {
  const isOk = current === target;
  const themes = {
    blue: 'from-blue-500 to-blue-600 shadow-blue-100 ring-blue-50',
    emerald: 'from-emerald-500 to-emerald-600 shadow-emerald-100 ring-emerald-50',
    amber: 'from-amber-500 to-amber-600 shadow-amber-100 ring-amber-50',
  };

  return (
    <div className={`relative p-6 rounded-3xl border border-white/50 shadow-xl transition-all duration-300 ${isOk ? 'bg-white ring-1' : 'bg-white/60 opacity-80'}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-1">{label}</span>
          <div className="text-3xl font-black text-slate-900 leading-none">
            {current} <span className="text-sm font-bold text-slate-300">/ {target}</span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${themes[color]} flex items-center justify-center text-white shadow-lg`}>
          {isOk ? <Wand2 size={24} /> : <div className="text-lg font-bold">!</div>}
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-[10px] font-bold text-slate-400">
          <span>Tiến độ</span>
          <span>{Math.round((current / target) * 100)}%</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((current / target) * 100, 100)}%` }}
            className={`h-full bg-gradient-to-r ${themes[color]}`}
          />
        </div>
      </div>
      
      {isOk && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-2 -right-2 bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg border-2 border-white"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
        </motion.div>
      )}
    </div>
  );
}

