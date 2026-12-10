import Reveal from './Reveal';
import ui from '@/styles/components/ui.module.css';

export function Stagger({ children, as: Element = 'div', className = '', ...props }) {
  return (
    <Element className={`${ui.sequence} ${className}`} {...props}>
      {children}
    </Element>
  );
}
export function StaggerItem(props) {
  return <Reveal {...props} />;
}
