import {
  Bot,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import { FigmaIcon, GithubIcon } from './BrandIcons';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = 'h-5 w-5' }: TechIconProps) {
  switch (iconKey) {
    case 'python':
      return <Terminal className={className} />;
    case 'c':
    case 'cpp':
      return <Cpu className={className} />;
    case 'java':
      return <Braces className={className} />;
    case 'javascript':
      return <FileCode2 className={className} />;
    case 'html':
      return <Code2 className={className} />;
    case 'css':
      return <Palette className={className} />;
    case 'react':
      return <Globe className={className} />;
    case 'fastapi':
      return <Zap className={className} />;
    case 'flask':
    case 'spring':
      return <Server className={className} />;
    case 'sql':
    case 'postgresql':
      return <Database className={className} />;
    case 'hashmap':
      return <Layers className={className} />;
    case 'uipath':
      return <Workflow className={className} />;
    case 'git':
      return <GitBranch className={className} />;
    case 'github':
      return <GithubIcon className={className} />;
    case 'figma':
      return <FigmaIcon className={className} />;
    case 'canva':
      return <Sparkles className={className} />;
    case 'vscode':
      return <Code2 className={className} />;
    case 'napkin':
    case 'stitch':
      return <Bot className={className} />;
    default:
      return <Code2 className={className} />;
  }
}
