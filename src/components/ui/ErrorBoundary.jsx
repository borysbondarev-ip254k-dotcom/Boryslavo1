import { Component } from 'react';

// Класовий компонент: межі помилок (Error Boundary) у React реалізуються лише класами.
// Перехоплює помилки рендеру нижче по дереву й показує запасний інтерфейс замість білого екрана.
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Помилка інтерфейсу:', error, info?.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="error-boundary" role="alert">
        <h1>Щось пішло не так</h1>
        <p>Під час відображення сторінки сталася помилка. Спробуйте перезавантажити сторінку.</p>
        <button type="button" className="app-button app-button-primary" onClick={this.handleReload}>
          Перезавантажити
        </button>
      </div>
    );
  }
}
