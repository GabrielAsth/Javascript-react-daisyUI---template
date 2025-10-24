import { useEffect, useState } from "react";

export default function ModalAlterarSenha({ open, onClose, onSubmit }) {
    const [atual, setAtual] = useState("");
    const [nova, setNova] = useState("");
    const [conf, setConf] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        function onKey(e) { if (e.key === "Escape") onClose?.(); }
        if (open) document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    useEffect(() => {
        if (!open) {
            setAtual(""); setNova(""); setConf(""); setSaving(false);
        }
    }, [open]);

    if (!open) return null;

    const canSave = nova.length >= 6 && nova === conf;

    async function handleSave() {
        if (!canSave) return;
        try {
            setSaving(true);
            await onSubmit?.({ atual, nova });
            onClose?.();
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center">
            <div className="absolute inset-0 bg-black/60" onClick={onClose} />
            <div className="relative w-full sm:max-w-md bg-slate-800 border border-slate-700 sm:rounded-xl p-4 sm:p-6 shadow-lg">
                <div className="flex items-start justify-between mb-4">
                    <h2 className="text-xl font-bold text-white">Alterar senha</h2>
                    <button
                        onClick={onClose}
                        className="ml-4 rounded-md p-2 hover:bg-slate-700"
                        aria-label="Fechar modal"
                    >
                        ✕
                    </button>
                </div>

                <div className="space-y-3 text-white">
                    <div>
                        <label className="block text-sm mb-1">Senha atual</label>
                        <input
                            type="password"
                            className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2"
                            value={atual}
                            onChange={(e) => setAtual(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-1">Nova senha</label>
                        <input
                            type="password"
                            className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2"
                            value={nova}
                            onChange={(e) => setNova(e.target.value)}
                            placeholder="Mínimo 6 caracteres"
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-1">Confirmar nova senha</label>
                        <input
                            type="password"
                            className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2"
                            value={conf}
                            onChange={(e) => setConf(e.target.value)}
                        />
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-2">
                    <button
                        onClick={onClose}
                        className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!canSave || saving}
                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg"
                    >
                        {saving ? "Salvando..." : "Salvar"}
                    </button>
                </div>
            </div>
        </div>
    );
}
