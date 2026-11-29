import { LayoutGrid, GanttChart, ListTodo, Columns3, List, Ship, Puzzle, FileText } from 'lucide-react';

export const VIEWS = [
  { key: 'summary', path: '/', icon: LayoutGrid },
  { key: 'timeline', path: '/timeline', icon: GanttChart },
  { key: 'backlog', path: '/backlog', icon: ListTodo },
  { key: 'board', path: '/board', icon: Columns3 },
  { key: 'list', path: '/list', icon: List },
  { key: 'releases', path: '/releases', icon: Ship },
  { key: 'components', path: '/components', icon: Puzzle },
  { key: 'pages', path: '/pages', icon: FileText },
];
