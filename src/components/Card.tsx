import classes from './Card.module.css'

export interface CardProps {
  header?: string
  content?: string | string[]
  contentRender?: (content: string) => JSX.Element
  footer?: string
}

const defaultContentRender = (content: string): JSX.Element => <p>{content}</p>

export default function Card(props: CardProps = {}): JSX.Element {
  const {
    header = 'Card Header',
    content = 'Card Content',
    contentRender = defaultContentRender,
    footer = 'Card Footer',
  } = props

  return (
    <div className={classes.card}>
      <h2>Card Component</h2>
      <div className={classes.header}>{header}</div>

      <div className={classes.content}>
        {
          // 一般map渲染会在 -- 内部 进行判断处理
          Array.isArray(content)
            ? content.map((item, index) => <div key={index}>{contentRender(item)}</div>)
            : contentRender(content)
        }
      </div>
      <div className={classes.footer}>{footer}</div>
    </div>
  )
}