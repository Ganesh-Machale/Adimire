import React from 'react';
import {
  Globe,
  Smartphone,
  Cpu,
  TrendingUp,
  Palette,
  Cloud,
  Server,
  Layers,
  Code2,
} from 'lucide-react';

const iconMap = {
  Globe,
  FaGlobe: Globe,
  Smartphone,
  FaMobileAlt: Smartphone,
  Cpu,
  TrendingUp,
  FaChartLine: TrendingUp,
  Palette,
  FaPaintBrush: Palette,
  Cloud,
  FaCloud: Cloud,
  Server,
  Layers,
  Code2,
  FaCogs: Code2,
};

const ServiceIcon = ({ name, className = 'w-5 h-5' }) => {
  const Icon = iconMap[name] || Code2;
  return <Icon className={className} />;
};

export default ServiceIcon;
