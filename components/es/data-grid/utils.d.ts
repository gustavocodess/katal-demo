declare const _stringToBoolean: (value: any) => boolean;
declare const _stringToArray: (value: any) => any;
declare const _stringToNumber: (value: any) => number;
declare class _Emitter<T = void> {
    listeners: Set<(t: T) => void>;
    addListener(listener: (t: T) => void): void;
    removeListener(listener: (t: T) => void): void;
    emit: (t: T) => boolean;
}
export { _stringToBoolean, _stringToArray, _stringToNumber, _Emitter };
