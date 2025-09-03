

const Login = () => {
  return (
    <section>
      <div>
        <h1>Login</h1>
        <form>
          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              placeholder="Digite seu email"
            />
          </div>
          <div>
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              placeholder="Digite sua senha"
            />
          </div>
          <button>
            Entrar
          </button>
        </form>
      </div>

    </section>
  )
}

export default Login
