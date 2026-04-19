import { useForm, SubmitHandler } from 'react-hook-form';
import './HookForm.css';
import {z} from "zod" 
import { zodResolver } from '@hookform/resolvers/zod';
import { zhCN } from 'zod/locales';

// 创建基本验证表结构 
// 同时定义了字段类型，和字段验证规则 /// 简化了验证处理 
const  schema = z.object({
    email: z.string().email(),
    password: z.string().min(6).max(16)
}) 

z.config(zhCN())

//  从模式反转获取类型 ：
type FormFields = z.infer<typeof schema>

// type FormFields = {
//   email: string;
//   password: string;
// };

const HookForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    setError
  } = useForm<FormFields>({ defaultValues:{
    email:"<EMAIL>"
    ,password:"<PASSWORD>"
  },
   resolver:zodResolver(schema)
});

  // 获取表单值用于预览
//   const watchedValues = watch();

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    // // 模拟异步提交
    console.log(data)
    try{
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('表单提交:', data);
    throw new Error('邮箱错误'); // 这个错误是会在input 提交是改变的 

    }catch(error:any){  
        setError("root",{message:error.message})
    }

  };

  return (
    <div className="hook-form-container">
      <div className="form-card">
        <h2>React Hook Form 演示</h2>
        <p className="form-desc">使用 react-hook-form 进行表单处理</p>

        <form onSubmit={handleSubmit(onSubmit)} className="hook-form">
          {/* Email 字段 */}
          <div className="form-group">
            <label htmlFor="email">邮箱</label>
            <input
              id="email"
              type="email"
              placeholder="请输入邮箱"
              className={`form-input ${errors.email ? 'error' : ''}`}
              {...register('email')}
            />
            {errors.email && (
              <span className="error-message">{errors.email.message}</span>
            )}
          </div>

          {/* Password 字段 */}
          <div className="form-group">
            <label htmlFor="password">密码</label>
            <input
              id="password"
              type="password"
              placeholder="请输入密码"
              className={`form-input ${errors.password ? 'error' : ''}`}
              {...register('password', { required: '密码不能为空' })}
            />
            {errors.password && (
              <span className="error-message">{errors.password.message}</span>
            )}
          </div>

          {/* 提交按钮 */}
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? '提交中...' : '登录'}
          </button>
             {/*表单提交的整体性错误 - 可能不属于某个表单字段 */} 
  
          {errors.root && (
              <span className="error-message">{errors.root.message}</span>
            )}      

        </form>

        {/* 实时预览 */}
        {/* <div className="preview-section">
          <h4>实时预览</h4>
          <pre className="preview-code">
            {JSON.stringify(watchedValues, null, 2)}
          </pre>
        </div> */}
      </div>
    </div>
  );
};

export default HookForm;
