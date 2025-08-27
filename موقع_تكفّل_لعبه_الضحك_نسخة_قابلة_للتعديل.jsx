import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ——————————————
// ملاحظات سريعة لتعديل الموقع:
// 1) لتغيير الأسماء الافتراضية عدّل مصفوفة defaultNames تحت.
// 2) العملة ثابتة: "ريال تسعيني" — عدّل النص إن ودك.
// 3) جاهز للطباعة/المشاركة: فيه إيصال وهمي بعد الدفع.
// 4) كل الستايل بـ Tailwind فقط (سهولة في التعديل).
// ——————————————

const defaultNames = [
  "يزن العنزي",
  "ياسر الحربي",
  "عمر الخواجه",
];

export default function FunnyBailSite() {
  const [names, setNames] = useState(defaultNames);
  const [selected, setSelected] = useState<string | null>(null);
  const [amount, setAmount] = useState<string>("");
  const [paid, setPaid] = useState<null | { name: string; amount: number }>(null);
  const currency = "ريال تسعيني"; // عدّلها لو تحب

  useEffect(() => {
    document.documentElement.dir = "rtl"; // واجهة يمين-يسار
    document.title = "موقع تكفّل — للضحك";
  }, []);

  const isValidAmount = useMemo(() => {
    const n = Number(amount);
    return Number.isFinite(n) && n > 0 && n <= 999999;
  }, [amount]);

  const onPay = () => {
    if (!selected) return;
    if (!isValidAmount) return;
    setPaid({ name: selected, amount: Number(amount) });
  };

  const reset = () => {
    setSelected(null);
    setAmount("");
    setPaid(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800 p-4 sm:p-6">
      <div className="max-w-3xl mx-auto">
        <header className="mb-6 sm:mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900"
          >
            موقع التكفّل 😆
          </motion.h1>
          <p className="mt-2 text-slate-600">
            أنا مسجون في لعبة، اختَر واحد وتكفّل عنه وقدّر المبلغ اللي بتدفعه.
            العملة المعتمدة: <span className="font-semibold">{currency}</span>.
          </p>
        </header>

        {/* صندوق الخيارات */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
          {names.map((n) => (
            <button
              key={n}
              onClick={() => setSelected(n)}
              className={`group relative rounded-2xl border bg-white p-4 shadow-sm hover:shadow-md transition-all text-start {
                selected === n ? "border-indigo-500 ring-2 ring-indigo-200" : "border-slate-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 flex items-center justify-center rounded-xl text-lg font-bold shadow-sm ${
                  selected === n ? "bg-indigo-50 text-indigo-600" : "bg-slate-50 text-slate-500"
                }`}>
                  {n[0]}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{n}</div>
                  <div className="text-xs text-slate-500">مرشّح للتكفّل</div>
                </div>
              </div>
              {selected === n && (
                <motion.div
                  layoutId="selectedGlow"
                  className="absolute inset-0 rounded-2xl ring-2 ring-indigo-200"
                />
              )}
            </button>
          ))}
        </section>

        {/* إدخال المبلغ */}
        <section className="mb-6">
          <label htmlFor="amount" className="block text-sm font-semibold text-slate-700 mb-2">
            كم بتدفع تكفّل؟
          </label>
          <div className="flex items-center gap-3">
            <input
              id="amount"
              inputMode="numeric"
              placeholder={`مثال: 90 (بالـ ${currency})`}
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
            <span className="shrink-0 text-slate-700 font-bold px-3 py-2 rounded-lg bg-slate-100 border border-slate-200">
              {currency}
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            أدخل رقمًا موجبًا. الحد الأقصى للتسلية فقط.
          </div>
        </section>

        {/* أزرار التحكم */}
        <section className="flex flex-wrap items-center gap-3 mb-8">
          <button
            onClick={onPay}
            disabled={!selected || !isValidAmount}
            className={`rounded-2xl px-5 py-3 font-semibold shadow-sm transition-all ${
              !selected || !isValidAmount
                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            ادفع التكفّل الآن
          </button>
          <button
            onClick={reset}
            className="rounded-2xl px-5 py-3 font-semibold shadow-sm bg-white border border-slate-200 hover:bg-slate-50"
          >
            تصفير الاختيارات
          </button>
        </section>

        {/* إيصال الدفع الوهمي */}
        <AnimatePresence>
          {paid && (
            <motion.section
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-slate-900">إيصال تكفّل (غير رسمي) 🤝</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    مبروك! تم تسجيل تكفّلك بنجاح — استمتع بالضحك 😂
                  </p>
                </div>
                <span className="inline-flex items-center rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 border border-emerald-200">
                  مدفوع
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
                  <div className="text-slate-500">المكفول</div>
                  <div className="font-semibold text-slate-900">{paid.name}</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
                  <div className="text-slate-500">المبلغ</div>
                  <div className="font-semibold text-slate-900">
                    {paid.amount.toLocaleString()} {currency}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
                  <div className="text-slate-500">العملية</div>
                  <div className="font-semibold text-slate-900">#FNY-{String(paid.amount).slice(0,4)}-{paid.name.charCodeAt(0)}</div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                <span>هذا الموقع للضحك فقط.</span>
                <span>لا توجد مدفوعات حقيقية هنا.</span>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* إعدادات سريعة لتعديل الأسماء مباشرة من الواجهة */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-3">إعدادات سريعة</h3>
          <p className="text-sm text-slate-600 mb-4">
            تبغى تغيّر الأسماء بدون لمس الكود؟ عدّلها هنا مباشرة 👇
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            {names.map((n, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-xs text-slate-500">#{i + 1}</span>
                <input
                  value={n}
                  onChange={(e) => {
                    const copy = [...names];
                    copy[i] = e.target.value;
                    setNames(copy);
                    if (selected === n) setSelected(e.target.value);
                  }}
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-sm"
                />
              </div>
            ))}
          </div>
          <div className="text-xs text-slate-500">
            للتعديل المتقدّم غيّر مصفوفة <code className="px-1 bg-slate-100 rounded">defaultNames</code> في أعلى الملف.
          </div>
        </section>

        {/* فوتر */}
        <footer className="mt-10 text-center text-xs text-slate-500">
          صنع بحب — للضحك فقط. © {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}
