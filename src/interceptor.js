/**
 * @class JHTTPINTERCEPTOR
 */
class JHTTPINTERCEPTOR {
    constructor() {
        this._interceptors = [];
        this._handler = Object.create({
            get: function (name) {
                return this[name];
            },
            set: function (name, handler) {
                this[name] = handler;
            }
        });
    }

    /**
         *
         * @param {*} type
         * @param {*} handler
         */
    set(handler) {
        if (handler) {
            if (typeof handler === "function") {
                handler = handler();
            }

            if (typeof handler === "object") {
                this._interceptors.push(handler);
            }
        }

        return this;
    }

    /**
     *
     * @param {*} type
     */
    get(type) {
        return this._interceptors.filter(item => item.type === type);
    };

    /**
     *
     * @param {*} options
     */
    resolve(type, options) {
        var _interceptor = this.get(type);
        var _resolved = 0;
        const process = (inter, idx) => {
            if (typeof inter.handler === 'string') {
                inter.handler = _handler.get(inter.handler);
            }

            if (isFunction(inter.handler)) {
                options = inter.handler(options);
                _resolved++;
            }
        }
        
        return new Promise((resolve) => {
            if (_interceptor.length) {
                _interceptor.forEach(process);
                if (_resolved == _interceptor.length) {
                    resolve(options);
                }
            } else {
                resolve(options);
            }
        });
    }

    registerHandler(name, handler) {
        this._handler.set(name, (handler || (options => options)));
    }
}