class EventBus {
    constructor() {
        this.events = new Map();
    }

    on(event, callback) {
        if (typeof callback !== 'function') {
            throw new TypeError('callback must be a function');
        }
        
        if (!this.events.has(event)) {
            this.events.set(event, []);
        }
        this.events.get(event).push(callback);
        
        // 返回取消订阅函数
        return () => this.off(event, callback);
    }

    once(event, callback) {
        const wrapper = (...args) => {
            this.off(event, wrapper);
            callback(...args);
        };
        return this.on(event, wrapper);
    }

    off(event, callback) {
        if (!this.events.has(event)) return;
        
        const callbacks = this.events.get(event);
        const index = callbacks.indexOf(callback);
        if (index > -1) {
            callbacks.splice(index, 1);
            // 清理空数组
            if (callbacks.length === 0) {
                this.events.delete(event);
            }
        }
    }

    emit(event, ...args) {
        if (!this.events.has(event)) {
            return false; // 无监听器
        }
        
        this.events.get(event).forEach(fn => fn(...args));
        return true;
    }

    clear(event) {
        if (event) {
            this.events.delete(event);
        } else {
            this.events.clear();
        }
    }
}
