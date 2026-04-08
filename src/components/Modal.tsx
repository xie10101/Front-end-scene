import { ReactNode, FC } from 'react'
import classes from './Modal.module.css'

interface ModalProps {
  children?: ReactNode
}

interface ModalContentProps {
  content?: ReactNode
}

interface ModalHeaderProps {
  header?: ReactNode
}

interface ModalFooterProps {
  footer?: ReactNode
}

type ModalComponent = FC<ModalProps> & {
  header: FC<ModalHeaderProps>
  content: FC<ModalContentProps>
  footer: FC<ModalFooterProps>
}

const Modal: ModalComponent = ({ children = 'Modal Content' }) => {
  // 复合式组件搭建尝试
  return (
    <div className={classes.modal}>
      {children}
    </div>
  )
}

export const ModalContent: FC<ModalContentProps> = ({ content = 'Default Content' }) => {
  return <div className={classes.content}>{content}</div>
}

export const ModalHeader: FC<ModalHeaderProps> = ({ header = 'Modal Header' }) => {
  return <div className={classes.header}>{header}</div>
}

export const ModalFooter: FC<ModalFooterProps> = ({ footer = 'Modal Footer' }) => {
  return <div className={classes.footer}>{footer}</div>
}

// 静态挂载

//  实质了解 ：
// children 获取- context -实现 子组件之间的通信
Modal.header = ModalHeader
Modal.content = ModalContent
Modal.footer = ModalFooter

export default Modal
