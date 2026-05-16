'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { hireEmployee, transferEmployee, terminateEmployee } from '@/app/actions/intranet';
import { FiUserPlus, FiRefreshCw, FiUserMinus, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

export default function OperationsPanel() {
  const [activeTab, setActiveTab] = useState<'hire' | 'transfer' | 'terminate'>('hire');
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  
  const formRef = useRef<HTMLFormElement>(null);

  const handleAction = async (action: (data: FormData) => Promise<{ success: boolean, message: string }>, formData: FormData) => {
    setIsLoading(true);
    setFeedback(null);
    
    try {
      const result = await action(formData);
      setFeedback({ type: result.success ? 'success' : 'error', message: result.message });
      if (result.success && formRef.current) {
        formRef.current.reset();
      }
    } catch (error) {
      setFeedback({ type: 'error', message: 'Ocurrió un error inesperado.' });
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { id: 'hire', label: 'Contratación', icon: <FiUserPlus className="mr-2" /> },
    { id: 'transfer', label: 'Transferencia', icon: <FiRefreshCw className="mr-2" /> },
    { id: 'terminate', label: 'Baja', icon: <FiUserMinus className="mr-2" /> },
  ] as const;

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden font-sans">
      <div className="flex border-b border-zinc-200 dark:border-zinc-800">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setFeedback(null); }}
            className={`flex-1 flex items-center justify-center py-4 text-sm font-medium transition-colors ${
              activeTab === tab.id 
                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-900/10' 
                : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`mb-6 p-4 rounded-xl flex items-start gap-3 ${
                feedback.type === 'success' 
                  ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50' 
                  : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-800/50'
              }`}
            >
              {feedback.type === 'success' ? <FiCheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" /> : <FiAlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />}
              <p className="text-sm font-medium">{feedback.message}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <form 
          ref={formRef}
          action={(formData) => {
            if (activeTab === 'hire') handleAction(hireEmployee, formData);
            if (activeTab === 'transfer') handleAction(transferEmployee, formData);
            if (activeTab === 'terminate') handleAction(terminateEmployee, formData);
          }}
          className="space-y-4"
        >
          {activeTab === 'hire' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Nombre Completo</label>
                  <input name="name" required className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Usuario</label>
                  <input name="username" required className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Salario Anual ($)</label>
                  <input name="salary" type="number" required className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Departamento</label>
                  <select name="department" required className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                    <option value="">Selecciona un departamento...</option>
                    <option value="Ingeniería">Ingeniería</option>
                    <option value="Ventas">Ventas</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Dirección">Dirección</option>
                  </select>
                </div>
              </div>
              <motion.button whileTap={{ scale: 0.98 }} disabled={isLoading} type="submit" className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center">
                {isLoading ? 'Procesando...' : 'Completar Contratación'}
              </motion.button>
            </motion.div>
          )}

          {activeTab === 'transfer' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">ID del Empleado</label>
                <input name="employeeId" required className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Nuevo Departamento</label>
                <select name="newDepartment" required className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                  <option value="">Selecciona el nuevo departamento...</option>
                  <option value="Ingeniería">Ingeniería</option>
                  <option value="Ventas">Ventas</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Dirección">Dirección</option>
                </select>
              </div>
              <motion.button whileTap={{ scale: 0.98 }} disabled={isLoading} type="submit" className="w-full mt-4 bg-amber-600 hover:bg-amber-700 text-white font-medium py-2.5 rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center">
                {isLoading ? 'Procesando...' : 'Transferir Empleado'}
              </motion.button>
            </motion.div>
          )}

          {activeTab === 'terminate' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">ID del Empleado a dar de Baja</label>
                <input name="employeeId" required className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>
              <motion.button whileTap={{ scale: 0.98 }} disabled={isLoading} type="submit" className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white font-medium py-2.5 rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center">
                {isLoading ? 'Procesando...' : 'Procesar Baja'}
              </motion.button>
            </motion.div>
          )}
        </form>
      </div>
    </div>
  );
}
