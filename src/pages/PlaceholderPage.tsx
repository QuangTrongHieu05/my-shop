import React from 'react';
import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  description?: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center"
    >
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-amber-500/25"
      >
        <Construction className="text-white" size={48} />
      </motion.div>
      <h1 className="text-3xl font-bold text-white mb-4">{title}</h1>
      <p className="text-white/60 max-w-md">
        {description || 'Trang này đang được phát triển. Vui lòng quay lại sau!'}
      </p>
    </motion.div>
  );
}
