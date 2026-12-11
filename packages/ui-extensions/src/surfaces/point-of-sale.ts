// The point of sale types are generated from the POS extension contracts in
// shop/world (`./point-of-sale/generated`): change the `.contract` files there,
// not these types. The modules beside `generated` hold the values that types
// cannot declare.
export * from './point-of-sale/generated';
export {POS_EVENT_NAMES, POS_INTERCEPT_NAMES} from './point-of-sale/events';
export {posListTemplate} from './point-of-sale/pos-list-template';
