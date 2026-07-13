import React, { useState, useEffect } from 'react';
import { getTranslation } from '../translations';
import { Language, OrderInquiry } from '../types';
import { Shield, Eye, Trash2, Check, Download, RefreshCw, X, ShieldCheck } from 'lucide-react';

interface AdminPanelProps {
  currentLang: Language;
  onClose: () => void;
}

export default function AdminPanel({ currentLang, onClose }: AdminPanelProps) {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [inquiries, setInquiries] = useState<OrderInquiry[]>([]);

  // Load inquiries from localStorage
  const loadInquiries = () => {
    const raw = localStorage.getItem('sultanov_inquiries');
    if (raw) {
      setInquiries(JSON.parse(raw));
    } else {
      setInquiries([]);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadInquiries();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '1234' || passcode === 'admin') {
      setIsAuthenticated(true);
      setErrorMsg('');
    } else {
      setErrorMsg(getTranslation('admin.incorrect', currentLang));
    }
  };

  const handleStatusChange = (id: string, newStatus: 'new' | 'contacted' | 'completed') => {
    const updated = inquiries.map(inq => {
      if (inq.id === id) {
        return { ...inq, status: newStatus };
      }
      return inq;
    });
    setInquiries(updated);
    localStorage.setItem('sultanov_inquiries', JSON.stringify(updated));
  };

  const handleDelete = (id: string) => {
    if (confirm(currentLang === 'ru' ? 'Вы уверены, что хотите удалить эту заявку?' : 'Are you sure you want to delete this inquiry?')) {
      const filtered = inquiries.filter(inq => inq.id !== id);
      setInquiries(filtered);
      localStorage.setItem('sultanov_inquiries', JSON.stringify(filtered));
    }
  };

  // Seed sample data for Azamat so the dashboard looks fully realized
  const seedDemoData = () => {
    const demoInquiries: OrderInquiry[] = [
      {
        id: 'inq-demo1',
        customerName: currentLang === 'ru' ? 'Дмитрий Соколов' : 'Dmitry Sokolov',
        companyName: 'EuroBerry LLC (Moscow)',
        phone: '+7 (495) 777-88-99',
        email: 'sokolov@euroberry.ru',
        country: 'ru',
        items: [
          { productId: 'raspberry', quantity: 20000, packaging: 'Corrugated boxes 10kg with PE liner' },
          { productId: 'cherry', quantity: 15000, packaging: 'Multi-layer paper bags 25kg' }
        ],
        notes: currentLang === 'ru' ? 'Требуется постоянная поставка по 1 рефрижератору в месяц с августа. Ждем фитосанитарный сертификат.' : 'Requires regular shipments of 1 reefer truck per month starting August.',
        status: 'new',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString() // 2 hours ago
      },
      {
        id: 'inq-demo2',
        customerName: currentLang === 'ru' ? 'Музаффар Каримов' : 'Muzaffar Karimov',
        companyName: 'Tashkent Agro Trade',
        phone: '+998 (90) 123-45-67',
        email: 'karimov@agrotrade.uz',
        country: 'uz',
        items: [
          { productId: 'boysenberry', quantity: 8000, packaging: 'Cardboard partition trays 5kg' }
        ],
        notes: currentLang === 'ru' ? 'Интересует Ежемалина экстра класса для кондитерских цехов в Ташкенте. Нужен самовывоз из Кадамжая.' : 'Interested in extra grade boysenberries for pastry production in Tashkent.',
        status: 'contacted',
        createdAt: new Date(Date.now() - 3600000 * 18).toISOString() // 18 hours ago
      }
    ];

    localStorage.setItem('sultanov_inquiries', JSON.stringify(demoInquiries));
    setInquiries(demoInquiries);
  };

  // Export to JSON
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(inquiries, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sultanov_berry_inquiries_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto" id="admin-panel-overlay">
      
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-slate-950 px-6 py-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-cyan-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">
              {getTranslation('nav.admin', currentLang)}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* AUTHENTICATION SCREEN */}
        {!isAuthenticated ? (
          <div className="p-8 max-w-md mx-auto text-center space-y-6 flex-1 flex flex-col justify-center my-12">
            <div className="inline-flex p-4 rounded-full bg-cyan-950/40 text-cyan-400 border border-cyan-800/60">
              <Shield className="h-10 w-10 animate-pulse" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-black text-white">
                {getTranslation('admin.passcode', currentLang)}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {currentLang === 'ru' 
                  ? 'Кабинет Азамата Султанова для управления заказами и экспорта клиентской базы.' 
                  : 'Azamat Sultanov private workspace to manage cold-chain orders and client database.'}
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder={getTranslation('admin.passcode.placeholder', currentLang)}
                  className="w-full h-12 px-4 bg-slate-950 border border-slate-800 rounded-xl text-center font-mono focus:outline-none focus:border-cyan-500 text-slate-200"
                />
                {errorMsg && (
                  <p className="text-xs text-rose-500 font-bold mt-2">
                    {errorMsg}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 text-white font-bold text-sm tracking-wide transition-all shadow-lg cursor-pointer"
              >
                {getTranslation('admin.submit', currentLang)}
              </button>
            </form>
          </div>
        ) : (
          /* MAIN ADMIN WORKSPACE */
          <div className="p-6 overflow-y-auto flex-1 flex flex-col justify-between">
            
            <div>
              {/* Toolbar Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    {getTranslation('admin.inquiries', currentLang)}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">
                    {currentLang === 'ru' ? 'Всего заявок' : 'Total requests'}: {inquiries.length}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={seedDemoData}
                    className="px-4 py-2 text-xs font-bold rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
                    title="Seed demo leads for testing"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>{currentLang === 'ru' ? 'Загрузить демо' : 'Load Demo Leads'}</span>
                  </button>

                  <button
                    onClick={handleExport}
                    disabled={inquiries.length === 0}
                    className="px-4 py-2 text-xs font-bold rounded-lg bg-cyan-950/50 hover:bg-cyan-900/50 text-cyan-300 border border-cyan-800/60 transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{getTranslation('admin.export', currentLang)}</span>
                  </button>
                </div>
              </div>

              {/* Inquiries List */}
              {inquiries.length === 0 ? (
                <div className="bg-slate-950/60 border border-slate-800 p-12 rounded-2xl text-center text-slate-400 space-y-4 my-4">
                  <ShieldCheck className="h-12 w-12 text-slate-600 mx-auto" />
                  <p className="text-sm max-w-md mx-auto">
                    {getTranslation('admin.no_inquiries', currentLang)}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        inq.status === 'new'
                          ? 'bg-rose-950/10 border-rose-900/40'
                          : inq.status === 'contacted'
                          ? 'bg-slate-900/80 border-slate-800'
                          : 'bg-slate-950/40 border-slate-900 opacity-60'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-800/60">
                        {/* Client details */}
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-white text-base">
                              {inq.customerName}
                            </h4>
                            {inq.companyName && (
                              <span className="text-xs font-medium text-slate-400 bg-slate-850 px-2 py-0.5 rounded border border-slate-800">
                                {inq.companyName}
                              </span>
                            )}
                          </div>
                          
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 font-mono mt-1">
                            <span>📱 {inq.phone}</span>
                            <span>📧 {inq.email}</span>
                            <span className="uppercase font-bold text-cyan-400">📍 {inq.country.toUpperCase()}</span>
                          </div>
                        </div>

                        {/* Status badge & Date */}
                        <div className="flex items-center gap-3 self-start md:self-center">
                          <span className="text-[10px] text-slate-500 font-mono">
                            {new Date(inq.createdAt).toLocaleString(currentLang === 'ru' ? 'ru-RU' : 'en-US')}
                          </span>
                          
                          <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border ${
                            inq.status === 'new'
                              ? 'bg-rose-950/40 text-rose-400 border-rose-800/60'
                              : inq.status === 'contacted'
                              ? 'bg-cyan-950/40 text-cyan-400 border-cyan-800/60'
                              : 'bg-slate-900 text-slate-500 border-slate-800'
                          }`}>
                            {getTranslation(`admin.status.${inq.status}`, currentLang)}
                          </span>
                        </div>
                      </div>

                      {/* Requested items detail */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-8 space-y-2">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block">
                            {currentLang === 'ru' ? 'Расчет ягод:' : 'Requested berries:'}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {inq.items.map((item, idx) => (
                              <span
                                key={idx}
                                className="text-xs bg-slate-950 text-rose-300 px-3 py-1.5 rounded-xl border border-slate-800/80 font-bold"
                              >
                                {item.productId === 'raspberry' ? (currentLang === 'ru' ? 'Малина' : 'Raspberry') : item.productId === 'cherry' ? (currentLang === 'ru' ? 'Вишня' : 'Cherry') : (currentLang === 'ru' ? 'Ежемалина' : 'Boysenberry')}{' '}
                                — <span className="font-mono text-white">{(item.quantity / 1000).toFixed(1)} т</span>{' '}
                                <span className="text-[10px] font-normal text-slate-400 font-mono">({item.packaging})</span>
                              </span>
                            ))}
                          </div>

                          {inq.notes && (
                            <div className="text-xs text-slate-300 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60 mt-3 leading-relaxed">
                              <span className="font-bold text-slate-500 block mb-0.5">{currentLang === 'ru' ? 'Комментарий клиента:' : 'Comments:'}</span>
                              "{inq.notes}"
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="md:col-span-4 flex md:flex-col items-center justify-end gap-2">
                          {inq.status !== 'contacted' && (
                            <button
                              onClick={() => handleStatusChange(inq.id, 'contacted')}
                              className="px-3 py-2 text-xs font-bold rounded-lg bg-cyan-950/20 text-cyan-400 hover:bg-cyan-950/40 border border-cyan-800/40 transition-colors cursor-pointer flex items-center gap-1 w-full justify-center"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>{getTranslation('admin.mark_contacted', currentLang)}</span>
                            </button>
                          )}

                          {inq.status !== 'completed' && (
                            <button
                              onClick={() => handleStatusChange(inq.id, 'completed')}
                              className="px-3 py-2 text-xs font-bold rounded-lg bg-emerald-950/20 text-emerald-400 hover:bg-emerald-950/40 border border-emerald-800/40 transition-colors cursor-pointer flex items-center gap-1 w-full justify-center"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>{getTranslation('admin.mark_completed', currentLang)}</span>
                            </button>
                          )}

                          <button
                            onClick={() => handleDelete(inq.id)}
                            className="px-3 py-2 text-xs font-bold rounded-lg bg-slate-800 hover:bg-rose-950/50 text-slate-400 hover:text-rose-400 border border-slate-700 hover:border-rose-900/50 transition-colors cursor-pointer flex items-center gap-1 w-full justify-center"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>{getTranslation('admin.delete', currentLang)}</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick passcode change / exit note */}
            <div className="text-center text-[10px] font-mono text-slate-600 mt-8 border-t border-slate-800 pt-4">
              {currentLang === 'ru' 
                ? 'Для защиты вашей базы данных никогда не делитесь паролем "1234". База данных хранится локально на вашем браузере.'
                : 'To secure your wholesale database, never share code "1234". All data complies with client-side sandbox restrictions.'}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
