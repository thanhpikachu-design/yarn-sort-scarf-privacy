//region block: polyfills
(function () {
  if (typeof globalThis === 'object')
    return;
  Object.defineProperty(Object.prototype, '__magic__', {get: function () {
    return this;
  }, configurable: true});
  __magic__.globalThis = __magic__;
  delete Object.prototype.__magic__;
}());
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.sort === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'sort', {value: function (compareFunction) {
      compareFunction = compareFunction || function (a, b) {
        if (a < b)
          return -1;
        if (a > b)
          return 1;
        if (a === b) {
          if (a !== 0)
            return 0;
          var ia = 1 / a;
          return ia === 1 / b ? 0 : ia < 0 ? -1 : 1;
        }
        return a !== a ? b !== b ? 0 : 1 : -1;
      };
      return Array.prototype.sort.call(this, compareFunction || totalOrderComparator);
    }});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
//endregion
(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis['YarnSortScarf:web'] = factory(typeof globalThis['YarnSortScarf:web'] === 'undefined' ? {} : globalThis['YarnSortScarf:web']);
}(function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  var hypot = Math.hypot;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForInterface(Comparable, 'Comparable');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(asIterable$$inlined$Iterable$1);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForInterface(MutableIterable, 'MutableIterable');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForObject(Digit, 'Digit');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [MutableIterable, Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [MutableIterable, Collection, KtList]);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(SubList, 'SubList', VOID, AbstractMutableList, [RandomAccess]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [MutableIterable, Collection, KtSet]);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [MutableIterable, Collection, KtList, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
  initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [MutableIterable, Collection]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [MutableIterable, Collection, KtSet]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashMapValuesDefault$iterator$1);
  initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [MutableIterable, Collection, KtSet]);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.l6(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [MutableIterable, Collection, KtSet]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException_init_$Create$, RuntimeException);
  initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(Error_0, 'Error', Error_init_$Create$, Error);
  initMetadataForClass(AssertionError, 'AssertionError', AssertionError_init_$Create$, Error_0);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(KClassImpl, 'KClassImpl');
  initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
  initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
  initMetadataForInterface(KProperty0, 'KProperty0');
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(DurationUnit, 'DurationUnit', VOID, Enum);
  initMetadataForObject(MonotonicTimeSource, 'MonotonicTimeSource');
  initMetadataForClass(Reading, 'Reading');
  initMetadataForClass(HrTimeSource, 'HrTimeSource');
  initMetadataForClass(PerformanceTimeSource, 'PerformanceTimeSource');
  initMetadataForObject(DateNowTimeSource, 'DateNowTimeSource');
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
  initMetadataForCompanion(Companion_4);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
  initMetadataForClass(AbstractMap$values$1$iterator$1);
  initMetadataForCompanion(Companion_5);
  initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
  initMetadataForCompanion(Companion_6);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, RandomAccess]);
  initMetadataForClass(Random, 'Random');
  initMetadataForObject(Default, 'Default', VOID, Random);
  initMetadataForCompanion(Companion_7);
  initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(DelimitedRangesSequence$iterator$1);
  initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
  initMetadataForCompanion(Companion_10);
  initMetadataForClass(Duration, 'Duration', VOID, VOID, [Comparable]);
  function compareTo(other) {
    return Duration__compareTo_impl_pchp0f(this.aa(other), Companion_getInstance_10().s7_1);
  }
  initMetadataForInterface(ComparableTimeMark, 'ComparableTimeMark', VOID, VOID, [Comparable]);
  initMetadataForClass(ValueTimeMark, 'ValueTimeMark', VOID, VOID, [ComparableTimeMark]);
  initMetadataForObject(Monotonic, 'Monotonic');
  initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
  initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
  initMetadataForClass(Pair, 'Pair');
  initMetadataForCompanion(Companion_11);
  function act$default(move, tape, $super) {
    tape = tape === VOID ? null : tape;
    return $super === VOID ? this.mc(move, tape) : $super.mc.call(this, move, tape);
  }
  function get_stuck() {
    var tmp;
    if (!this.uc()) {
      // Inline function 'kotlin.collections.isEmpty' call
      tmp = this.hc().length === 0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function hook(id, tape) {
    return false;
  }
  function hook$default(id, tape, $super) {
    tape = tape === VOID ? null : tape;
    return $super === VOID ? this.id(id, tape) : hook(id, tape);
  }
  function pulls() {
    return emptyList();
  }
  function saves() {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = this.hd();
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.let' call
      var it = this.ec();
      if (it.jd(element) && !it.ld()) {
        destination.f(element);
      }
    }
    return destination;
  }
  function shuffle(seed) {
    return false;
  }
  initMetadataForInterface(Puzzle, 'Puzzle');
  initMetadataForClass(Spools, 'Spools', VOID, VOID, [Puzzle]);
  initMetadataForClass(Belt, 'Belt', VOID, Spools);
  initMetadataForObject(Curve, 'Curve');
  initMetadataForClass(Game, 'Game');
  initMetadataForClass(Hud, 'Hud', Hud);
  initMetadataForClass(Phase, 'Phase', VOID, Enum);
  initMetadataForCompanion(Companion_12);
  initMetadataForClass(Knots, 'Knots', VOID, VOID, [Puzzle]);
  initMetadataForCompanion(Companion_13);
  initMetadataForClass(Tangle, 'Tangle');
  initMetadataForClass(Strand, 'Strand');
  initMetadataForClass(Book, 'Book');
  initMetadataForObject(Pack, 'Pack');
  initMetadataForClass(Reader, 'Reader');
  initMetadataForClass(Pegs, 'Pegs', VOID, VOID, [Puzzle]);
  initMetadataForClass(Rack, 'Rack');
  initMetadataForCompanion(Companion_14);
  initMetadataForClass(Tape, 'Tape', Tape);
  initMetadataForClass(Node, 'Node');
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Solver, 'Solver');
  initMetadataForClass(Gift, 'Gift');
  initMetadataForClass(Tool, 'Tool', VOID, Enum);
  initMetadataForClass(Save, 'Save');
  initMetadataForClass(Mode, 'Mode', VOID, Enum);
  initMetadataForClass(StreakDay, 'StreakDay');
  initMetadataForClass(Deal, 'Deal');
  initMetadataForClass(Unravel, 'Unravel', VOID, Spools);
  initMetadataForClass(Weave, 'Weave');
  initMetadataForCompanion(Companion_15);
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(Spool, 'Spool');
  initMetadataForObject(Glyphs, 'Glyphs');
  initMetadataForCompanion(Companion_16);
  initMetadataForClass(Paint, 'Paint');
  initMetadataForClass(Bit, 'Bit');
  initMetadataForCompanion(Companion_17);
  initMetadataForClass(Scene, 'Scene');
  initMetadataForClass(At, 'At', VOID, Enum);
  initMetadataForClass(Reel, 'Reel');
  initMetadataForClass(Act, 'Act');
  initMetadataForClass(Lap, 'Lap');
  initMetadataForCompanion(Companion_18);
  initMetadataForClass(Show, 'Show');
  initMetadataForClass(Loom, 'Loom', VOID, Show);
  initMetadataForClass(At_0, 'At', VOID, Enum);
  initMetadataForClass(Yarn, 'Yarn', Yarn);
  initMetadataForClass(Basket, 'Basket', Basket);
  initMetadataForClass(Act_0, 'Act');
  initMetadataForCompanion(Companion_19);
  initMetadataForClass(Mess, 'Mess', VOID, Show);
  initMetadataForClass(Note, 'Note', VOID, Enum);
  initMetadataForClass(Cue, 'Cue', VOID, Enum);
  initMetadataForCompanion(Companion_20);
  initMetadataForClass(Cues, 'Cues', Cues);
  initMetadataForClass(Ring, 'Ring');
  initMetadataForCompanion(Companion_21);
  initMetadataForClass(Stand, 'Stand', VOID, Show);
  initMetadataForObject(Ease, 'Ease');
  initMetadataForClass(Kept, 'Kept');
  initMetadataForClass(run$host$1);
  initMetadataForClass(WebGpu, 'WebGpu');
  //endregion
  function CharSequence() {
  }
  function Comparable() {
  }
  function Number_0() {
  }
  function throwUninitializedPropertyAccessException(name) {
    throw UninitializedPropertyAccessException_init_$Create$_0('lateinit property ' + name + ' has not been initialized');
  }
  function get_indices(_this__u8e3s4) {
    return new IntRange(0, get_lastIndex(_this__u8e3s4));
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function contains(_this__u8e3s4, element) {
    return indexOf_0(_this__u8e3s4, element) >= 0;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function indexOf_0(_this__u8e3s4, element) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (element === _this__u8e3s4[index]) {
          return index;
        }
      }
       while (inductionVariable <= last);
    return -1;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function sortedArray(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      return _this__u8e3s4;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.apply' call
    var this_0 = _this__u8e3s4.slice();
    sort(this_0);
    return this_0;
  }
  function average(_this__u8e3s4) {
    var sum = 0.0;
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sum = sum + element;
      count = count + 1 | 0;
    }
    return count === 0 ? NaN : sum / count;
  }
  function firstOrNull(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4[0];
    }
    return tmp;
  }
  function lastOrNull(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4[_this__u8e3s4.length - 1 | 0];
    }
    return tmp;
  }
  function last(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      throw NoSuchElementException_init_$Create$_0('Array is empty.');
    return _this__u8e3s4[get_lastIndex_0(_this__u8e3s4)];
  }
  function single(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.f(item);
    }
    return destination;
  }
  function getOrNull_0(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.g();
    $l$loop: while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function getOrNull_1(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.k() : false) ? _this__u8e3s4.j(index) : null;
  }
  function toIntArray(_this__u8e3s4) {
    var result = new Int32Array(_this__u8e3s4.k());
    var index = 0;
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = element;
    }
    return result;
  }
  function plus(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList_init_$Create$_0(_this__u8e3s4.k() + elements.k() | 0);
      result.o(_this__u8e3s4);
      result.o(elements);
      return result;
    } else {
      var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.k())
        return toList(_this__u8e3s4);
      if (n === 1)
        return listOf(first(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.g();
    $l$loop: while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      list.f(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function takeLast(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    var size = _this__u8e3s4.k();
    if (n >= size)
      return toList(_this__u8e3s4);
    if (n === 1)
      return listOf(last_0(_this__u8e3s4));
    var list = ArrayList_init_$Create$_0(n);
    if (isInterface(_this__u8e3s4, RandomAccess)) {
      var inductionVariable = size - n | 0;
      if (inductionVariable < size)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          list.f(_this__u8e3s4.j(index));
        }
         while (inductionVariable < size);
    } else {
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s = _this__u8e3s4.p(size - n | 0);
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        list.f(item);
      }
    }
    return list;
  }
  function plus_0(_this__u8e3s4, element) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.k() + 1 | 0);
    result.o(_this__u8e3s4);
    result.f(element);
    return result;
  }
  function toSet(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.k()) {
        case 0:
          tmp = emptySet();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.j(0);
          } else {
            tmp_0 = _this__u8e3s4.g().i();
          }

          tmp = setOf(tmp_0);
          break;
        default:
          tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.k())));
          break;
      }
      return tmp;
    }
    return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
  }
  function firstOrNull_0(_this__u8e3s4) {
    return _this__u8e3s4.q() ? null : _this__u8e3s4.j(0);
  }
  function toList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.k()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.j(0);
          } else {
            tmp_0 = _this__u8e3s4.g().i();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
  }
  function reversed(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.k() <= 1;
    } else {
      tmp = false;
    }
    if (tmp)
      return toList(_this__u8e3s4);
    var list = toMutableList_0(_this__u8e3s4);
    reverse(list);
    return list;
  }
  function toMutableList(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function lastOrNull_0(_this__u8e3s4) {
    return _this__u8e3s4.q() ? null : _this__u8e3s4.j(_this__u8e3s4.k() - 1 | 0);
  }
  function first(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.g();
      if (!iterator.h())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.i();
    }
  }
  function last_0(_this__u8e3s4) {
    if (_this__u8e3s4.q())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.j(get_lastIndex_2(_this__u8e3s4));
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      destination.f(item);
    }
    return destination;
  }
  function toMutableList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function sortedWith(_this__u8e3s4, comparator) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.k() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sortWith(this_0, comparator);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList_0(_this__u8e3s4);
    sortWith_0(this_1, comparator);
    return this_1;
  }
  function first_0(_this__u8e3s4) {
    if (_this__u8e3s4.q())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.j(0);
  }
  function shuffle_0(_this__u8e3s4, random) {
    var inductionVariable = get_lastIndex_2(_this__u8e3s4);
    if (1 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var j = random.r(i + 1 | 0);
        _this__u8e3s4.s(j, _this__u8e3s4.s(i, _this__u8e3s4.j(j)));
      }
       while (1 <= inductionVariable);
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_8().t_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function downTo(_this__u8e3s4, to) {
    return Companion_instance_9.u(_this__u8e3s4, to, -1);
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function step(_this__u8e3s4, step) {
    checkStepIsPositive(step > 0, step);
    return Companion_instance_9.u(_this__u8e3s4.v_1, _this__u8e3s4.w_1, _this__u8e3s4.x_1 > 0 ? step : -step | 0);
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn_1(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtMost_0(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceIn_2(_this__u8e3s4, minimumValue, maximumValue) {
    if (compare(minimumValue, maximumValue) > 0)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue.toString() + ' is less than minimum ' + minimumValue.toString() + '.');
    if (compare(_this__u8e3s4, minimumValue) < 0)
      return minimumValue;
    if (compare(_this__u8e3s4, maximumValue) > 0)
      return maximumValue;
    return _this__u8e3s4;
  }
  function asIterable(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
  }
  function asIterable$$inlined$Iterable$1($this_asIterable) {
    this.y_1 = $this_asIterable;
  }
  protoOf(asIterable$$inlined$Iterable$1).g = function () {
    return this.y_1.g();
  };
  function drop(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return substring_0(_this__u8e3s4, coerceAtMost(n, _this__u8e3s4.length));
  }
  function getOrNull_2(_this__u8e3s4, index) {
    return (0 <= index ? index <= (charSequenceLength(_this__u8e3s4) - 1 | 0) : false) ? charSequenceGet(_this__u8e3s4, index) : null;
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function _Char___init__impl__6a9atx_0(code) {
    // Inline function 'kotlin.UShort.toInt' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
    return _Char___init__impl__6a9atx(tmp$ret$0);
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__compareTo_impl_ypi4mb_0($this, other) {
    return Char__compareTo_impl_ypi4mb($this.z_1, other instanceof Char ? other.z_1 : THROW_CCE());
  }
  function Char__plus_impl_qi7pgj($this, other) {
    return numberToChar(_get_value__a43j40($this) + other | 0);
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char__equals_impl_x6719k($this, other) {
    if (!(other instanceof Char))
      return false;
    return _get_value__a43j40($this) === _get_value__a43j40(other.z_1);
  }
  function Char__hashCode_impl_otmys($this) {
    return _get_value__a43j40($this);
  }
  function Companion() {
    Companion_instance = this;
    this.a1_1 = _Char___init__impl__6a9atx(0);
    this.b1_1 = _Char___init__impl__6a9atx(65535);
    this.c1_1 = _Char___init__impl__6a9atx(55296);
    this.d1_1 = _Char___init__impl__6a9atx(56319);
    this.e1_1 = _Char___init__impl__6a9atx(56320);
    this.f1_1 = _Char___init__impl__6a9atx(57343);
    this.g1_1 = _Char___init__impl__6a9atx(55296);
    this.h1_1 = _Char___init__impl__6a9atx(57343);
    this.i1_1 = 2;
    this.j1_1 = 16;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function Char(value) {
    Companion_getInstance();
    this.z_1 = value;
  }
  protoOf(Char).k1 = function (other) {
    return Char__compareTo_impl_ypi4mb(this.z_1, other);
  };
  protoOf(Char).d = function (other) {
    return Char__compareTo_impl_ypi4mb_0(this, other);
  };
  protoOf(Char).toString = function () {
    return toString(this.z_1);
  };
  protoOf(Char).equals = function (other) {
    return Char__equals_impl_x6719k(this.z_1, other);
  };
  protoOf(Char).hashCode = function () {
    return Char__hashCode_impl_otmys(this.z_1);
  };
  function Collection() {
  }
  function KtSet() {
  }
  function KtList() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function MutableIterable() {
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function Enum(name, ordinal) {
    this.u1_1 = name;
    this.v1_1 = ordinal;
  }
  protoOf(Enum).w1 = function (other) {
    return compareTo_0(this.v1_1, other.v1_1);
  };
  protoOf(Enum).d = function (other) {
    return this.w1(other instanceof Enum ? other : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.u1_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_1() {
    Companion_instance_1 = this;
    this.x1_1 = new Long(0, -2147483648);
    this.y1_1 = new Long(-1, 2147483647);
    this.z1_1 = 8;
    this.a2_1 = 64;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function Long(low, high) {
    Companion_getInstance_1();
    Number_0.call(this);
    this.b2_1 = low;
    this.c2_1 = high;
  }
  protoOf(Long).d2 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).d = function (other) {
    return this.d2(other instanceof Long ? other : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function abs(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (_this__u8e3s4 < 0) {
      // Inline function 'kotlin.js.internal.unaryMinus' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = -_this__u8e3s4;
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function FunctionAdapter() {
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function get_ZERO() {
    _init_properties_boxedLong_kt__v24qrw();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_boxedLong_kt__v24qrw();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  var longArrayClass;
  function compare(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function convertToInt(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.b2_1;
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.c2_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = divide(_this__u8e3s4, radixLong);
        var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = divide(rem_0, radixToPower);
      var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.c2_1 === other.c2_1 && _this__u8e3s4.b2_1 === other.b2_1;
  }
  function hashCode(l) {
    _init_properties_boxedLong_kt__v24qrw();
    return l.b2_1 ^ l.c2_1;
  }
  function fromInt(value) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.c2_1 < 0;
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(_this__u8e3s4, negate(other));
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.b2_1 >= 0 ? _this__u8e3s4.b2_1 : 4.294967296E9 + _this__u8e3s4.b2_1;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.c2_1 === 0 && _this__u8e3s4.b2_1 === 0;
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.c2_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.c2_1 & 65535;
    var a16 = _this__u8e3s4.b2_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.b2_1 & 65535;
    var b48 = other.c2_1 >>> 16 | 0;
    var b32 = other.c2_1 & 65535;
    var b16 = other.b2_1 >>> 16 | 0;
    var b00 = other.b2_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function negate(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(invert(_this__u8e3s4), new Long(1, 0));
  }
  function fromNumber(value) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function add(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    var a48 = _this__u8e3s4.c2_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.c2_1 & 65535;
    var a16 = _this__u8e3s4.b2_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.b2_1 & 65535;
    var b48 = other.c2_1 >>> 16 | 0;
    var b32 = other.c2_1 & 65535;
    var b16 = other.b2_1 >>> 16 | 0;
    var b00 = other.b2_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return (_this__u8e3s4.b2_1 & 1) === 1;
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) < 0;
  }
  function invert(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(~_this__u8e3s4.b2_1, ~_this__u8e3s4.c2_1);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(divide(halfThis, other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, divide(rem, other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = divide(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(divide(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(divide(_this__u8e3s4, negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.b2_1 >>> numBits_0 | 0 | _this__u8e3s4.c2_1 << (32 - numBits_0 | 0), _this__u8e3s4.c2_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.c2_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.c2_1 >= 0 ? 0 : -1);
      }
    }
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.b2_1 << numBits_0, _this__u8e3s4.c2_1 << numBits_0 | (_this__u8e3s4.b2_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.b2_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function modulo(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return subtract(_this__u8e3s4, multiply(divide(_this__u8e3s4, other), other));
  }
  function bitwiseAnd(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.b2_1 & other.b2_1, _this__u8e3s4.c2_1 & other.c2_1);
  }
  function bitwiseOr(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.b2_1 | other.b2_1, _this__u8e3s4.c2_1 | other.c2_1);
  }
  function bitwiseXor(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.b2_1 ^ other.b2_1, _this__u8e3s4.c2_1 ^ other.c2_1);
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.b2_1 >>> numBits_0 | 0 | _this__u8e3s4.c2_1 << (32 - numBits_0 | 0), _this__u8e3s4.c2_1 >>> numBits_0 | 0);
      } else {
        var tmp;
        if (numBits_0 === 32) {
          tmp = new Long(_this__u8e3s4.c2_1, 0);
        } else {
          tmp = new Long(_this__u8e3s4.c2_1 >>> (numBits_0 - 32 | 0) | 0, 0);
        }
        return tmp;
      }
    }
  }
  function numberToLong(a) {
    _init_properties_boxedLong_kt__v24qrw();
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  function isLongArray(a) {
    _init_properties_boxedLong_kt__v24qrw();
    return isJsArray(a) && a.$type$ === 'LongArray';
  }
  function longArrayClass$lambda(it) {
    _init_properties_boxedLong_kt__v24qrw();
    return !(it == null) ? isLongArray(it) : false;
  }
  var properties_initialized_boxedLong_kt_lfwt2;
  function _init_properties_boxedLong_kt__v24qrw() {
    if (!properties_initialized_boxedLong_kt_lfwt2) {
      properties_initialized_boxedLong_kt_lfwt2 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp = Array;
      longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      tmp = substring(a, startIndex, endIndex);
    } else {
      tmp = a.c(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function contentHashCodeInternal(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    if (a == null)
      return 0;
    var result = 1;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = imul(result, 31) + hashCode_0(a[i]) | 0;
      }
       while (inductionVariable < last);
    return result;
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo_0(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, toNumber(b));
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.d(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    if (isCallableReference(obj1) && isCallableReference(obj2)) {
      if (obj1 === obj2)
        return true;
      if (obj1.$id != obj2.$id)
        return false;
      if (obj1.$flags != obj2.$flags)
        return false;
      if (obj1.$arity != obj2.$arity)
        return false;
      if (obj1.$bound == null && obj2.$bound == null)
        return true;
      if (obj1.$bound === obj2.$bound)
        return true;
      if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
        return false;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound1 = obj1.$bound;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound2 = obj2.$bound;
      return contentEqualsInternal(bound1, bound2);
    }
    return obj1 === obj2;
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getCallableReferenceHashCode(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    var hash = obj.$flags;
    hash = imul(31, hash) + hashCode_0(obj.$id) | 0;
    var tmp = imul(31, hash);
    var tmp0_elvis_lhs = obj.$arity;
    // Inline function 'kotlin.js.unsafeCast' call
    hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
    var bound = obj.$bound;
    if (bound != null && isJsArray(bound)) {
      // Inline function 'kotlin.js.unsafeCast' call
      var boundArray = bound;
      hash = imul(31, hash) + contentHashCodeInternal(boundArray) | 0;
    }
    return hash;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var mask = BigInt(4.294967295E9);
    var bigNumber = abs(value);
    var hashCode = 0;
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (value < 0) {
      tmp = -1;
    } else {
      tmp = 1;
    }
    var signum = tmp;
    $l$loop: while (true) {
      // Inline function 'kotlin.js.internal.isZero' call
      if (!!(bigNumber == 0)) {
        break $l$loop;
      }
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var self_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var chunk = Number(self_0);
      hashCode = imul(31, hashCode) + chunk | 0;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function boxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function unboxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function THROW_IAE(msg) {
    throw IllegalArgumentException_init_$Create$_0(msg);
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function jsGenerateInterfaceSymbol() {
    return generateInterfaceSymbolById();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    var prototype = ctor.prototype;
    if (!(interfaces == null)) {
      var inductionVariable = 0;
      var last = interfaces.length;
      while (inductionVariable < last) {
        var i = interfaces[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        Object.assign(prototype, i.prototype);
        prototype[i.Symbol] = true;
      }
    }
    if (kind === 'interface') {
      ctor.Symbol = generateInterfaceSymbolById();
    }
  }
  function generateInterfaceSymbolById() {
    return '#__interface_' + generateInterfaceId();
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function primitiveArrayConcat(args) {
    var size_local = 0;
    var inductionVariable = 0;
    var last = args.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = size_local;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        size_local = tmp + args[i].length | 0;
      }
       while (!(i === last));
    var a = args[0];
    // Inline function 'kotlin.js.unsafeCast' call
    var result = new a.constructor(size_local);
    // Inline function 'kotlin.js.asDynamic' call
    if (a.$type$ != null) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'withType' call
      result.$type$ = a.$type$;
    }
    size_local = 0;
    var inductionVariable_0 = 0;
    var last_0 = args.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var arr = args[i_0];
        var inductionVariable_1 = 0;
        var last_1 = arr.length - 1 | 0;
        if (inductionVariable_1 <= last_1)
          do {
            var j = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var _unary__edvuaz = size_local;
            size_local = _unary__edvuaz + 1 | 0;
            result[_unary__edvuaz] = arr[j];
          }
           while (!(j === last_1));
      }
       while (!(i_0 === last_0));
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return result;
  }
  function toByte(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 24 >> 24;
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function numberToDouble(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Number(a);
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberToChar(a) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = numberToInt(a);
    var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
    return _Char___init__impl__6a9atx_0(tmp$ret$0);
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function get_propertyRefClassMetadataCache() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return propertyRefClassMetadataCache;
  }
  var propertyRefClassMetadataCache;
  function metadataObject() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
  }
  function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    getter.get = getter;
    getter.set = setter;
    getter.callableName = name;
    // Inline function 'kotlin.js.unsafeCast' call
    return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
  }
  function getPropertyRefClass(obj, metadata, superType) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    obj.$metadata$ = metadata;
    obj.constructor = obj;
    var symbol = superType.Symbol;
    if (symbol != null) {
      // Inline function 'kotlin.js.asDynamic' call
      obj[symbol] = true;
    }
    Object.assign(obj, superType.prototype);
    return obj;
  }
  function getKPropMetadata(paramCount, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
  }
  function constructCallableReference(callable, arity, flags, signatureId, name, bounds) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    callable.callableName = name;
    callable.$flags = flags;
    callable.$arity = arity;
    callable.$id = signatureId;
    callable.$bound = bounds;
    return callable;
  }
  var properties_initialized_reflectRuntime_kt_inkhwd;
  function _init_properties_reflectRuntime_kt__5r4uu3() {
    if (!properties_initialized_reflectRuntime_kt_inkhwd) {
      properties_initialized_reflectRuntime_kt_inkhwd = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
    }
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isCallableReference(value) {
    return typeof value === 'function' && value.$flags != null && value.$arity != null;
  }
  function isInterface(obj, iface) {
    return obj[iface.Symbol] === true;
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isComparable(value) {
    var type = typeof value;
    return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function copyOf_1(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int8Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int8Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_2(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Float32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Float32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function sortWith(_this__u8e3s4, comparator) {
    if (_this__u8e3s4.length > 1) {
      sortArrayWith(_this__u8e3s4, comparator);
    }
  }
  function sort(_this__u8e3s4) {
    // Inline function 'kotlin.js.nativeSort' call
    var comparison = undefined;
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.sort(comparison);
  }
  function contentEquals(_this__u8e3s4, other) {
    return contentEqualsInternal(_this__u8e3s4, other);
  }
  function contentHashCode(_this__u8e3s4) {
    return contentHashCodeInternal(_this__u8e3s4);
  }
  function contentToString(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : joinToString(_this__u8e3s4, ', ', '[', ']');
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function reverse(_this__u8e3s4) {
    var midPoint = (_this__u8e3s4.k() / 2 | 0) - 1 | 0;
    if (midPoint < 0)
      return Unit_instance;
    var reverseIndex = get_lastIndex_2(_this__u8e3s4);
    var inductionVariable = 0;
    if (inductionVariable <= midPoint)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = _this__u8e3s4.j(index);
        _this__u8e3s4.s(index, _this__u8e3s4.j(reverseIndex));
        _this__u8e3s4.s(reverseIndex, tmp);
        reverseIndex = reverseIndex - 1 | 0;
      }
       while (!(index === midPoint));
  }
  function digitToIntImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    var index = binarySearchRange(Digit_getInstance().f2_1, ch);
    var diff = ch - Digit_getInstance().f2_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  function Digit() {
    Digit_instance = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.f2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
  }
  var Digit_instance;
  function Digit_getInstance() {
    if (Digit_instance == null)
      new Digit();
    return Digit_instance;
  }
  function Comparator() {
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_4.h2(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_4.h2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [element];
    return new ArrayList(tmp$ret$0);
  }
  function checkCountOverflow(count) {
    if (count < 0) {
      throwCountOverflow();
    }
    return count;
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function sortWith_0(_this__u8e3s4, comparator) {
    collectionsSort(_this__u8e3s4, comparator);
  }
  function collectionsSort(list, comparator) {
    if (list.k() <= 1)
      return Unit_instance;
    var array = copyToArray(list);
    sortArrayWith(array, comparator);
    var inductionVariable = 0;
    var last = array.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.s(i, array[i]);
      }
       while (inductionVariable < last);
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).o = function (elements) {
    this.i2();
    var modified = false;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (this.f(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).i2 = function () {
  };
  function IteratorImpl($outer) {
    this.l2_1 = $outer;
    this.j2_1 = 0;
    this.k2_1 = -1;
  }
  protoOf(IteratorImpl).h = function () {
    return this.j2_1 < this.l2_1.k();
  };
  protoOf(IteratorImpl).i = function () {
    if (!this.h())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.j2_1;
    this.j2_1 = _unary__edvuaz + 1 | 0;
    tmp.k2_1 = _unary__edvuaz;
    return this.l2_1.j(this.k2_1);
  };
  protoOf(IteratorImpl).m2 = function () {
    // Inline function 'kotlin.check' call
    if (!!(this.k2_1 === -1)) {
      var message = 'Call next() or previous() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.l2_1.o2(this.k2_1);
    this.j2_1 = this.k2_1;
    this.k2_1 = -1;
  };
  function ListIteratorImpl($outer, index) {
    this.s2_1 = $outer;
    IteratorImpl.call(this, $outer);
    Companion_instance_4.t2(index, this.s2_1.k());
    this.j2_1 = index;
  }
  protoOf(ListIteratorImpl).u2 = function () {
    return this.j2_1 > 0;
  };
  protoOf(ListIteratorImpl).v2 = function () {
    return this.j2_1;
  };
  protoOf(ListIteratorImpl).w2 = function () {
    if (!this.u2())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    this.j2_1 = this.j2_1 - 1 | 0;
    tmp.k2_1 = this.j2_1;
    return this.s2_1.j(this.k2_1);
  };
  function SubList(list, fromIndex, toIndex) {
    AbstractMutableList.call(this);
    this.y2_1 = list;
    this.z2_1 = fromIndex;
    this.a3_1 = 0;
    Companion_instance_4.h2(this.z2_1, toIndex, this.y2_1.k());
    this.a3_1 = toIndex - this.z2_1 | 0;
  }
  protoOf(SubList).b3 = function (index, element) {
    Companion_instance_4.t2(index, this.a3_1);
    this.y2_1.b3(this.z2_1 + index | 0, element);
    this.a3_1 = this.a3_1 + 1 | 0;
  };
  protoOf(SubList).j = function (index) {
    Companion_instance_4.c3(index, this.a3_1);
    return this.y2_1.j(this.z2_1 + index | 0);
  };
  protoOf(SubList).o2 = function (index) {
    Companion_instance_4.c3(index, this.a3_1);
    var result = this.y2_1.o2(this.z2_1 + index | 0);
    this.a3_1 = this.a3_1 - 1 | 0;
    return result;
  };
  protoOf(SubList).s = function (index, element) {
    Companion_instance_4.c3(index, this.a3_1);
    return this.y2_1.s(this.z2_1 + index | 0, element);
  };
  protoOf(SubList).k = function () {
    return this.a3_1;
  };
  protoOf(SubList).i2 = function () {
    return this.y2_1.i2();
  };
  function AbstractMutableList$removeAll$lambda($elements) {
    return function (it) {
      return $elements.l1(it);
    };
  }
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.n2_1 = 0;
  }
  protoOf(AbstractMutableList).f = function (element) {
    this.i2();
    this.b3(this.k(), element);
    return true;
  };
  protoOf(AbstractMutableList).e3 = function (elements) {
    this.i2();
    return removeAll(this, AbstractMutableList$removeAll$lambda(elements));
  };
  protoOf(AbstractMutableList).g = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).l1 = function (element) {
    return this.d3(element) >= 0;
  };
  protoOf(AbstractMutableList).d3 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMutableList).p = function (index) {
    return new ListIteratorImpl(this, index);
  };
  protoOf(AbstractMutableList).f3 = function (fromIndex, toIndex) {
    return new SubList(this, fromIndex, toIndex);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.g3(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_4.h3(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.k3_1 = null;
    this.l3_1 = null;
  }
  protoOf(AbstractMutableMap).m3 = function () {
    return new HashMapValuesDefault(this);
  };
  protoOf(AbstractMutableMap).s1 = function () {
    var tmp0_elvis_lhs = this.l3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.m3();
      this.l3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).i2 = function () {
  };
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_6.r3(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_6.s3(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function resetAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[index] = null;
  }
  function Companion_2() {
    Companion_instance_2 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.n_1 = true;
    tmp.t3_1 = this_0;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    if (Companion_instance_2 == null)
      new Companion_2();
    return Companion_instance_2;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function increaseLength($this, amount) {
    var previous = $this.k();
    // Inline function 'kotlin.js.asDynamic' call
    $this.m_1.length = $this.k() + amount | 0;
    return previous;
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.c3(index, $this.k());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.t2(index, $this.k());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_2();
    AbstractMutableList.call(this);
    this.m_1 = array;
    this.n_1 = false;
  }
  protoOf(ArrayList).k = function () {
    return this.m_1.length;
  };
  protoOf(ArrayList).j = function (index) {
    return this.m_1[rangeCheck(this, index)];
  };
  protoOf(ArrayList).s = function (index, element) {
    this.i2();
    rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.m_1[index];
    this.m_1[index] = element;
    return this_0;
  };
  protoOf(ArrayList).f = function (element) {
    this.i2();
    // Inline function 'kotlin.js.asDynamic' call
    this.m_1.push(element);
    this.n2_1 = this.n2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).b3 = function (index, element) {
    this.i2();
    // Inline function 'kotlin.js.asDynamic' call
    this.m_1.splice(insertionRangeCheck(this, index), 0, element);
    this.n2_1 = this.n2_1 + 1 | 0;
  };
  protoOf(ArrayList).o = function (elements) {
    this.i2();
    if (elements.q())
      return false;
    var offset = increaseLength(this, elements.k());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this.m_1[offset + index_0 | 0] = item;
    }
    this.n2_1 = this.n2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).o2 = function (index) {
    this.i2();
    rangeCheck(this, index);
    this.n2_1 = this.n2_1 + 1 | 0;
    var tmp;
    if (index === get_lastIndex_2(this)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.m_1.pop();
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.m_1.splice(index, 1)[0];
    }
    return tmp;
  };
  protoOf(ArrayList).u3 = function (element) {
    this.i2();
    var inductionVariable = 0;
    var last = this.m_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (equals(this.m_1[index], element)) {
          // Inline function 'kotlin.js.asDynamic' call
          this.m_1.splice(index, 1);
          this.n2_1 = this.n2_1 + 1 | 0;
          return true;
        }
      }
       while (inductionVariable <= last);
    return false;
  };
  protoOf(ArrayList).v3 = function () {
    this.i2();
    var tmp = this;
    // Inline function 'kotlin.emptyArray' call
    tmp.m_1 = [];
    this.n2_1 = this.n2_1 + 1 | 0;
  };
  protoOf(ArrayList).d3 = function (element) {
    return indexOf(this.m_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.m_1);
  };
  protoOf(ArrayList).w3 = function () {
    return [].slice.call(this.m_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.w3();
  };
  protoOf(ArrayList).i2 = function () {
    if (this.n_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  var _stableSortingIsSupported;
  function sortArrayWith(array, comparator) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArrayWith$lambda(comparator);
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex(array), comparator);
    }
  }
  function getStableSortingIsSupported() {
    var tmp0_safe_receiver = _stableSortingIsSupported;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    _stableSortingIsSupported = false;
    // Inline function 'kotlin.js.unsafeCast' call
    var array = [];
    var inductionVariable = 0;
    if (inductionVariable < 600)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        array.push(index);
      }
       while (inductionVariable < 600);
    var comparison = getStableSortingIsSupported$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
    var inductionVariable_0 = 1;
    var last = array.length;
    if (inductionVariable_0 < last)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = array[index_0 - 1 | 0];
        var b = array[index_0];
        if ((a & 3) === (b & 3) && a >= b)
          return false;
      }
       while (inductionVariable_0 < last);
    _stableSortingIsSupported = true;
    return true;
  }
  function mergeSort(array, start, endInclusive, comparator) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = array.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var buffer = Array(size);
    var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
    if (!(result === array)) {
      var inductionVariable = start;
      if (inductionVariable <= endInclusive)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          array[i] = result[i];
        }
         while (!(i === endInclusive));
    }
  }
  function mergeSort_0(array, buffer, start, end, comparator) {
    if (start === end) {
      return array;
    }
    var median = (start + end | 0) / 2 | 0;
    var left = mergeSort_0(array, buffer, start, median, comparator);
    var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
    var target = left === buffer ? array : buffer;
    var leftIndex = start;
    var rightIndex = median + 1 | 0;
    var inductionVariable = start;
    if (inductionVariable <= end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (leftIndex <= median && rightIndex <= end) {
          var leftValue = left[leftIndex];
          var rightValue = right[rightIndex];
          if (comparator.compare(leftValue, rightValue) <= 0) {
            target[i] = leftValue;
            leftIndex = leftIndex + 1 | 0;
          } else {
            target[i] = rightValue;
            rightIndex = rightIndex + 1 | 0;
          }
        } else if (leftIndex <= median) {
          target[i] = left[leftIndex];
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = right[rightIndex];
          rightIndex = rightIndex + 1 | 0;
        }
      }
       while (!(i === end));
    return target;
  }
  function sortArrayWith$lambda($comparator) {
    return function (a, b) {
      return $comparator.compare(a, b);
    };
  }
  function getStableSortingIsSupported$lambda(a, b) {
    return (a & 3) - (b & 3) | 0;
  }
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.b4_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashMap_init_$Init$_2(initialCapacity, $this) {
    HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  protoOf(HashMap).p1 = function (key) {
    return this.b4_1.d4(key);
  };
  protoOf(HashMap).q1 = function (value) {
    return this.b4_1.q1(value);
  };
  protoOf(HashMap).m3 = function () {
    return new HashMapValues(this.b4_1);
  };
  protoOf(HashMap).t1 = function () {
    var tmp0_elvis_lhs = this.c4_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.b4_1);
      this.c4_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).r1 = function (key) {
    return this.b4_1.r1(key);
  };
  protoOf(HashMap).n3 = function (key, value) {
    return this.b4_1.n3(key, value);
  };
  protoOf(HashMap).k = function () {
    return this.b4_1.k();
  };
  function HashMap() {
    this.c4_1 = null;
  }
  function HashMapValues(backing) {
    AbstractMutableCollection.call(this);
    this.e4_1 = backing;
  }
  protoOf(HashMapValues).k = function () {
    return this.e4_1.k();
  };
  protoOf(HashMapValues).q = function () {
    return this.e4_1.k() === 0;
  };
  protoOf(HashMapValues).f4 = function (element) {
    return this.e4_1.q1(element);
  };
  protoOf(HashMapValues).l1 = function (element) {
    if (!true)
      return false;
    return this.f4(element);
  };
  protoOf(HashMapValues).g4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).f = function (element) {
    return this.g4(element);
  };
  protoOf(HashMapValues).h4 = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).o = function (elements) {
    return this.h4(elements);
  };
  protoOf(HashMapValues).g = function () {
    return this.e4_1.i4();
  };
  protoOf(HashMapValues).i2 = function () {
    return this.e4_1.j4();
  };
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).g = function () {
    return this.l4_1.m4();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.l4_1 = backing;
  }
  protoOf(HashMapEntrySetBase).k = function () {
    return this.l4_1.k();
  };
  protoOf(HashMapEntrySetBase).q = function () {
    return this.l4_1.k() === 0;
  };
  protoOf(HashMapEntrySetBase).n4 = function (element) {
    return this.l4_1.p4(element);
  };
  protoOf(HashMapEntrySetBase).l1 = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.n4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).o4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).f = function (element) {
    return this.o4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).o = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).m1 = function (elements) {
    return this.l4_1.q4(elements);
  };
  protoOf(HashMapEntrySetBase).i2 = function () {
    return this.l4_1.j4();
  };
  function HashMapValuesDefault$iterator$1($entryIterator) {
    this.r4_1 = $entryIterator;
  }
  protoOf(HashMapValuesDefault$iterator$1).h = function () {
    return this.r4_1.h();
  };
  protoOf(HashMapValuesDefault$iterator$1).i = function () {
    return this.r4_1.i().o1();
  };
  protoOf(HashMapValuesDefault$iterator$1).m2 = function () {
    return this.r4_1.m2();
  };
  function HashMapValuesDefault(backingMap) {
    AbstractMutableCollection.call(this);
    this.s4_1 = backingMap;
  }
  protoOf(HashMapValuesDefault).g4 = function (element) {
    throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
  };
  protoOf(HashMapValuesDefault).f = function (element) {
    return this.g4(element);
  };
  protoOf(HashMapValuesDefault).f4 = function (element) {
    return this.s4_1.q1(element);
  };
  protoOf(HashMapValuesDefault).l1 = function (element) {
    if (!true)
      return false;
    return this.f4(element);
  };
  protoOf(HashMapValuesDefault).g = function () {
    var entryIterator = this.s4_1.t1().g();
    return new HashMapValuesDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapValuesDefault).k = function () {
    return this.s4_1.k();
  };
  protoOf(HashMapValuesDefault).i2 = function () {
    return this.s4_1.i2();
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.t4_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet_init_$Init$_2(initialCapacity, $this) {
    HashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet_init_$Create$_0(initialCapacity) {
    return HashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).f = function (element) {
    return this.t4_1.n3(element, true) == null;
  };
  protoOf(HashSet).l1 = function (element) {
    return this.t4_1.d4(element);
  };
  protoOf(HashSet).q = function () {
    return this.t4_1.k() === 0;
  };
  protoOf(HashSet).g = function () {
    return this.t4_1.u4();
  };
  protoOf(HashSet).k = function () {
    return this.t4_1.k();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.f5_1.c5_1 === $this.h5_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.v4_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.y4_1.length;
  }
  function registerModification($this) {
    $this.c5_1 = $this.c5_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.a5_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.a5_1 | 0;
    var gaps = $this.a5_1 - $this.k() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_4.i5(_get_capacity__a9k9f3($this), minCapacity);
      $this.v4_1 = copyOfUninitializedElements($this.v4_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.w4_1;
      tmp.w4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.x4_1 = copyOf($this.x4_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_3, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.w4_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.w4_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.b5_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.w4_1;
    while (i < $this.a5_1) {
      var hash = $this.x4_1[i];
      if (hash >= 0) {
        $this.v4_1[j] = $this.v4_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.x4_1[j] = hash;
          $this.y4_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.v4_1, j, $this.a5_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.a5_1);
    }
    $this.a5_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.a5_1 > $this.d5_1) {
      compact($this, false);
    }
    $this.y4_1 = new Int32Array(newHashSize);
    $this.b5_1 = computeShift(Companion_instance_3, newHashSize);
    var i = 0;
    while (i < $this.a5_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.v4_1[i]);
    var probesLeft = $this.z4_1;
    while (true) {
      var index = $this.y4_1[hash_0];
      if (index === 0) {
        $this.y4_1[hash_0] = i + 1 | 0;
        $this.x4_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.z4_1;
    while (true) {
      var index = $this.y4_1[hash_0];
      if (index === 0)
        return -1;
      if (equals($this.v4_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findValue($this, value) {
    var i = $this.a5_1;
    $l$loop: while (true) {
      i = i - 1 | 0;
      if (!(i >= 0)) {
        break $l$loop;
      }
      if ($this.x4_1[i] >= 0 && equals(ensureNotNull($this.w4_1)[i], value))
        return i;
    }
    return -1;
  }
  function addKey($this, key) {
    $this.j4();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.z4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.y4_1[hash_0];
        if (index === 0) {
          if ($this.a5_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.a5_1;
          $this.a5_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.v4_1[putIndex] = key;
          $this.x4_1[putIndex] = hash_0;
          $this.y4_1[hash_0] = putIndex + 1 | 0;
          $this.d5_1 = $this.d5_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.z4_1)
            $this.z4_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.v4_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function removeEntryAt($this, index) {
    resetAt($this.v4_1, index);
    var tmp0_safe_receiver = $this.w4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetAt(tmp0_safe_receiver, index);
    }
    removeHashAt($this, $this.x4_1[index]);
    $this.x4_1[index] = -1;
    $this.d5_1 = $this.d5_1 - 1 | 0;
    registerModification($this);
  }
  function removeHashAt($this, removedHash) {
    var hash_0 = removedHash;
    var hole = removedHash;
    var probeDistance = 0;
    while (true) {
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      var index = $this.y4_1[hash_0];
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > $this.z4_1) {
        $this.y4_1[hole] = 0;
        return Unit_instance;
      }
      if (index === 0) {
        $this.y4_1[hole] = 0;
        return Unit_instance;
      }
      var otherHash = hash($this, $this.v4_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.y4_1[hole] = index;
        $this.x4_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
  }
  function contentEquals_0($this, other) {
    return $this.d5_1 === other.k() && $this.q4(other.t1());
  }
  function Companion_3() {
    this.j5_1 = -1640531527;
    this.k5_1 = 8;
    this.l5_1 = 2;
    this.m5_1 = -1;
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function Itr(map) {
    this.n5_1 = map;
    this.o5_1 = 0;
    this.p5_1 = -1;
    this.q5_1 = this.n5_1.c5_1;
    this.r5();
  }
  protoOf(Itr).r5 = function () {
    while (this.o5_1 < this.n5_1.a5_1 && this.n5_1.x4_1[this.o5_1] < 0) {
      this.o5_1 = this.o5_1 + 1 | 0;
    }
  };
  protoOf(Itr).h = function () {
    return this.o5_1 < this.n5_1.a5_1;
  };
  protoOf(Itr).m2 = function () {
    this.s5();
    // Inline function 'kotlin.check' call
    if (!!(this.p5_1 === -1)) {
      var message = 'Call next() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.n5_1.j4();
    removeEntryAt(this.n5_1, this.p5_1);
    this.p5_1 = -1;
    this.q5_1 = this.n5_1.c5_1;
  };
  protoOf(Itr).s5 = function () {
    if (!(this.n5_1.c5_1 === this.q5_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).i = function () {
    this.s5();
    if (this.o5_1 >= this.n5_1.a5_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.o5_1;
    this.o5_1 = _unary__edvuaz + 1 | 0;
    tmp.p5_1 = _unary__edvuaz;
    var result = this.n5_1.v4_1[this.p5_1];
    this.r5();
    return result;
  };
  function ValuesItr(map) {
    Itr.call(this, map);
  }
  protoOf(ValuesItr).i = function () {
    this.s5();
    if (this.o5_1 >= this.n5_1.a5_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.o5_1;
    this.o5_1 = _unary__edvuaz + 1 | 0;
    tmp.p5_1 = _unary__edvuaz;
    var result = ensureNotNull(this.n5_1.w4_1)[this.p5_1];
    this.r5();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).i = function () {
    this.s5();
    if (this.o5_1 >= this.n5_1.a5_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.o5_1;
    this.o5_1 = _unary__edvuaz + 1 | 0;
    tmp.p5_1 = _unary__edvuaz;
    var result = new EntryRef(this.n5_1, this.p5_1);
    this.r5();
    return result;
  };
  protoOf(EntriesItr).f6 = function () {
    if (this.o5_1 >= this.n5_1.a5_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.o5_1;
    this.o5_1 = _unary__edvuaz + 1 | 0;
    tmp.p5_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.n5_1.v4_1[this.p5_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.n5_1.w4_1)[this.p5_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.r5();
    return result;
  };
  protoOf(EntriesItr).g6 = function (sb) {
    if (this.o5_1 >= this.n5_1.a5_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.o5_1;
    this.o5_1 = _unary__edvuaz + 1 | 0;
    tmp.p5_1 = _unary__edvuaz;
    var key = this.n5_1.v4_1[this.p5_1];
    if (equals(key, this.n5_1))
      sb.j6('(this Map)');
    else
      sb.i6(key);
    sb.k6(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.n5_1.w4_1)[this.p5_1];
    if (equals(value, this.n5_1))
      sb.j6('(this Map)');
    else
      sb.i6(value);
    this.r5();
  };
  function EntryRef(map, index) {
    this.f5_1 = map;
    this.g5_1 = index;
    this.h5_1 = this.f5_1.c5_1;
  }
  protoOf(EntryRef).n1 = function () {
    checkForComodification(this);
    return this.f5_1.v4_1[this.g5_1];
  };
  protoOf(EntryRef).o1 = function () {
    checkForComodification(this);
    return ensureNotNull(this.f5_1.w4_1)[this.g5_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.n1(), this.n1());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.o1(), this.o1());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.n1();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.o1();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.n1()) + '=' + toString_0(this.o1());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.v4_1 = keysArray;
    this.w4_1 = valuesArray;
    this.x4_1 = presenceArray;
    this.y4_1 = hashArray;
    this.z4_1 = maxProbeDistance;
    this.a5_1 = length;
    this.b5_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
    this.c5_1 = 0;
    this.d5_1 = 0;
    this.e5_1 = false;
  }
  protoOf(InternalHashMap).k = function () {
    return this.d5_1;
  };
  protoOf(InternalHashMap).q1 = function (value) {
    return findValue(this, value) >= 0;
  };
  protoOf(InternalHashMap).r1 = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.w4_1)[index];
  };
  protoOf(InternalHashMap).d4 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).n3 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals_0(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.m4();
    while (it.h()) {
      result = result + it.f6() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.d5_1, 3) | 0);
    sb.j6('{');
    var i = 0;
    var it = this.m4();
    while (it.h()) {
      if (i > 0) {
        sb.j6(', ');
      }
      it.g6(sb);
      i = i + 1 | 0;
    }
    sb.j6('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).j4 = function () {
    if (this.e5_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).p4 = function (entry) {
    var index = findKey(this, entry.n1());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.w4_1)[index], entry.o1());
  };
  protoOf(InternalHashMap).l6 = function (entry) {
    return this.p4(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).u4 = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).i4 = function () {
    return new ValuesItr(this);
  };
  protoOf(InternalHashMap).m4 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap_init_$Init$($this) {
    HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$() {
    return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
    HashMap_init_$Init$_2(initialCapacity, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$_0(initialCapacity) {
    return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
  }
  protoOf(LinkedHashMap).i2 = function () {
    return this.b4_1.j4();
  };
  function LinkedHashMap() {
  }
  function LinkedHashSet_init_$Init$($this) {
    HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$() {
    return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_0(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$_1(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Init$_1(initialCapacity, $this) {
    LinkedHashSet_init_$Init$_0(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_0(initialCapacity) {
    return LinkedHashSet_init_$Init$_1(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  protoOf(LinkedHashSet).i2 = function () {
    return this.t4_1.j4();
  };
  function LinkedHashSet() {
  }
  function RandomAccess() {
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$_0(message) {
    var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function UninitializedPropertyAccessException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$() {
    var tmp = UninitializedPropertyAccessException_init_$Init$(objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$);
    return tmp;
  }
  function UninitializedPropertyAccessException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$_0(message) {
    var tmp = UninitializedPropertyAccessException_init_$Init$_0(message, objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$_0);
    return tmp;
  }
  function UninitializedPropertyAccessException() {
    captureStack(this, UninitializedPropertyAccessException);
  }
  function NumberFormatException_init_$Init$($this) {
    IllegalArgumentException_init_$Init$($this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$() {
    var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$);
    return tmp;
  }
  function NumberFormatException_init_$Init$_0(message, $this) {
    IllegalArgumentException_init_$Init$_0(message, $this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$_0(message) {
    var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$_0);
    return tmp;
  }
  function NumberFormatException() {
    captureStack(this, NumberFormatException);
  }
  function AssertionError_init_$Init$($this) {
    Error_init_$Init$($this);
    AssertionError.call($this);
    return $this;
  }
  function AssertionError_init_$Create$() {
    var tmp = AssertionError_init_$Init$(objectCreate(protoOf(AssertionError)));
    captureStack(tmp, AssertionError_init_$Create$);
    return tmp;
  }
  function AssertionError_init_$Init$_0(message, $this) {
    var tmp = message == null ? null : toString_1(message);
    Error_init_$Init$_0(tmp, message instanceof Error ? message : null, $this);
    AssertionError.call($this);
    return $this;
  }
  function AssertionError_init_$Create$_0(message) {
    var tmp = AssertionError_init_$Init$_0(message, objectCreate(protoOf(AssertionError)));
    captureStack(tmp, AssertionError_init_$Create$_0);
    return tmp;
  }
  function AssertionError() {
    captureStack(this, AssertionError);
  }
  function Error_init_$Init$($this) {
    extendThrowable($this);
    Error_0.call($this);
    return $this;
  }
  function Error_init_$Create$() {
    var tmp = Error_init_$Init$(objectCreate(protoOf(Error_0)));
    captureStack(tmp, Error_init_$Create$);
    return tmp;
  }
  function Error_init_$Init$_0(message, cause, $this) {
    extendThrowable($this, message, cause);
    Error_0.call($this);
    return $this;
  }
  function Error_0() {
    captureStack(this, Error_0);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function lazy(initializer) {
    return new UnsafeLazyImpl(initializer);
  }
  function abs_0(n) {
    return n < 0 ? -n | 0 : n;
  }
  function roundToInt(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > 2147483647) {
      tmp = 2147483647;
    } else if (_this__u8e3s4 < -2147483648) {
      tmp = -2147483648;
    } else {
      tmp = numberToInt(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function roundToLong(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > toNumber(new Long(-1, 2147483647))) {
      tmp = new Long(-1, 2147483647);
    } else if (_this__u8e3s4 < toNumber(new Long(0, -2147483648))) {
      tmp = new Long(0, -2147483648);
    } else {
      tmp = numberToLong(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  var INV_2_26;
  var INV_2_53;
  function defaultPlatformRandom() {
    _init_properties_PlatformRandom_kt__6kjv62();
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
    return Random_0(tmp$ret$0);
  }
  var properties_initialized_PlatformRandom_kt_uibhw8;
  function _init_properties_PlatformRandom_kt__6kjv62() {
    if (!properties_initialized_PlatformRandom_kt_uibhw8) {
      properties_initialized_PlatformRandom_kt_uibhw8 = true;
      // Inline function 'kotlin.math.pow' call
      INV_2_26 = Math.pow(2.0, -26);
      // Inline function 'kotlin.math.pow' call
      INV_2_53 = Math.pow(2.0, -53);
    }
  }
  function PrimitiveKClassImpl(jClass, simpleName, isInstanceFunction) {
    KClassImpl.call(this);
    this.v6_1 = jClass;
    this.w6_1 = simpleName;
    this.x6_1 = isInstanceFunction;
  }
  protoOf(PrimitiveKClassImpl).y6 = function () {
    return this.v6_1;
  };
  protoOf(PrimitiveKClassImpl).z6 = function () {
    return this.w6_1;
  };
  function KClassImpl() {
  }
  protoOf(KClassImpl).equals = function (other) {
    var tmp;
    if (other instanceof NothingKClassImpl) {
      tmp = false;
    } else {
      if (other instanceof KClassImpl) {
        tmp = (equals(this.y6(), other.y6()) && this.z6() == other.z6());
      } else {
        tmp = false;
      }
    }
    return tmp;
  };
  protoOf(KClassImpl).hashCode = function () {
    var tmp0_safe_receiver = this.z6();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(KClassImpl).toString = function () {
    return 'class ' + this.z6();
  };
  function NothingKClassImpl() {
  }
  function KProperty0() {
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.h6_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.h6_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.h6_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).c = function (startIndex, endIndex) {
    return substring(this.h6_1, startIndex, endIndex);
  };
  protoOf(StringBuilder).k6 = function (value) {
    this.h6_1 = this.h6_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).e = function (value) {
    this.h6_1 = this.h6_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).i6 = function (value) {
    this.h6_1 = this.h6_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).a7 = function (value) {
    return this.j6(value.toString());
  };
  protoOf(StringBuilder).b7 = function (value) {
    return this.j6(value.toString());
  };
  protoOf(StringBuilder).j6 = function (value) {
    var tmp = this;
    var tmp_0 = this.h6_1;
    tmp.h6_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).c7 = function (index, value) {
    Companion_instance_4.t2(index, this.a());
    this.h6_1 = substring(this.h6_1, 0, index) + toString(value) + substring_0(this.h6_1, index);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.h6_1;
  };
  protoOf(StringBuilder).d7 = function (value, startIndex, endIndex) {
    var stringCsq = toString_1(value);
    Companion_instance_4.e7(startIndex, endIndex, stringCsq.length);
    this.h6_1 = this.h6_1 + substring(stringCsq, startIndex, endIndex);
    return this;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function toInt(_this__u8e3s4) {
    var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      numberFormatError(_this__u8e3s4);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function digitOf(char, radix) {
    // Inline function 'kotlin.let' call
    var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
    return it >= radix ? -1 : it;
  }
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function substring_0(_this__u8e3s4, startIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  function compareTo_1(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$2 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$2, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$6 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$6, 0);
              if (!(thisChar === otherChar)) {
                return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo_0(_this__u8e3s4, other);
    }
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.f7_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).g7 = function (a, b) {
    return this.f7_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.g7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).e2 = function () {
    return this.f7_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.e2(), other.e2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.e2());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_1(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    if (!properties_initialized_stringJs_kt_nta8o4) {
      properties_initialized_stringJs_kt_nta8o4 = true;
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    }
  }
  function repeat(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = "Count 'n' must be non-negative, but was " + n + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var tmp;
    switch (n) {
      case 0:
        tmp = '';
        break;
      case 1:
        tmp = toString_1(_this__u8e3s4);
        break;
      default:
        var result = '';
        // Inline function 'kotlin.text.isEmpty' call

        if (!(charSequenceLength(_this__u8e3s4) === 0)) {
          var s = toString_1(_this__u8e3s4);
          var count = n;
          $l$loop: while (true) {
            if ((count & 1) === 1) {
              result = result + s;
            }
            count = count >>> 1 | 0;
            if (count === 0) {
              break $l$loop;
            }
            s = s + s;
          }
        }

        return result;
    }
    return tmp;
  }
  function startsWith(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeStartsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.startsWith(prefix, 0);
    } else
      return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  var static_init_called;
  function static_init() {
    if (static_init_called)
      return Unit_instance;
    static_init_called = true;
    DurationUnit_NANOSECONDS_instance = new DurationUnit('NANOSECONDS', 0, 1.0);
    DurationUnit_MICROSECONDS_instance = new DurationUnit('MICROSECONDS', 1, 1000.0);
    DurationUnit_MILLISECONDS_instance = new DurationUnit('MILLISECONDS', 2, 1000000.0);
    DurationUnit_SECONDS_instance = new DurationUnit('SECONDS', 3, 1.0E9);
    DurationUnit_MINUTES_instance = new DurationUnit('MINUTES', 4, 6.0E10);
    DurationUnit_HOURS_instance = new DurationUnit('HOURS', 5, 3.6E12);
    DurationUnit_DAYS_instance = new DurationUnit('DAYS', 6, 8.64E13);
  }
  var DurationUnit_NANOSECONDS_instance;
  var DurationUnit_MICROSECONDS_instance;
  var DurationUnit_MILLISECONDS_instance;
  var DurationUnit_SECONDS_instance;
  var DurationUnit_MINUTES_instance;
  var DurationUnit_HOURS_instance;
  var DurationUnit_DAYS_instance;
  function DurationUnit(name, ordinal, scale) {
    Enum.call(this, name, ordinal);
    this.j7_1 = scale;
  }
  function convertDurationUnit(value, sourceUnit, targetUnit) {
    var sourceCompareTarget = compareTo_0(sourceUnit.j7_1, targetUnit.j7_1);
    return sourceCompareTarget > 0 ? value * (sourceUnit.j7_1 / targetUnit.j7_1) : sourceCompareTarget < 0 ? value / (targetUnit.j7_1 / sourceUnit.j7_1) : value;
  }
  function convertDurationUnit_0(value, sourceUnit, targetUnit) {
    var sourceCompareTarget = compareTo_0(sourceUnit.j7_1, targetUnit.j7_1);
    var tmp;
    if (sourceCompareTarget > 0) {
      var scale = numberToLong(sourceUnit.j7_1 / targetUnit.j7_1);
      var result = multiply(value, scale);
      tmp = equalsLong(divide(result, scale), value) ? result : compare(value, new Long(0, 0)) > 0 ? new Long(-1, 2147483647) : new Long(0, -2147483648);
    } else if (sourceCompareTarget < 0) {
      tmp = divide(value, numberToLong(targetUnit.j7_1 / sourceUnit.j7_1));
    } else {
      tmp = value;
    }
    return tmp;
  }
  function DurationUnit_NANOSECONDS_getInstance() {
    static_init();
    return DurationUnit_NANOSECONDS_instance;
  }
  function DurationUnit_MICROSECONDS_getInstance() {
    static_init();
    return DurationUnit_MICROSECONDS_instance;
  }
  function DurationUnit_MILLISECONDS_getInstance() {
    static_init();
    return DurationUnit_MILLISECONDS_instance;
  }
  function DurationUnit_SECONDS_getInstance() {
    static_init();
    return DurationUnit_SECONDS_instance;
  }
  function DurationUnit_MINUTES_getInstance() {
    static_init();
    return DurationUnit_MINUTES_instance;
  }
  function DurationUnit_HOURS_getInstance() {
    static_init();
    return DurationUnit_HOURS_instance;
  }
  function DurationUnit_DAYS_getInstance() {
    static_init();
    return DurationUnit_DAYS_instance;
  }
  function MonotonicTimeSource() {
    MonotonicTimeSource_instance = this;
    var tmp = this;
    // Inline function 'kotlin.run' call
    var isNode = typeof process !== 'undefined' && process.versions && !!process.versions.node;
    var tmp_0;
    if (isNode) {
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = process;
      tmp_0 = new HrTimeSource(tmp$ret$2);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp0_safe_receiver = typeof self !== 'undefined' ? self : globalThis;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.performance;
      var tmp_1;
      if (tmp1_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = new PerformanceTimeSource(tmp1_safe_receiver);
      }
      var tmp2_elvis_lhs = tmp_1;
      tmp_0 = tmp2_elvis_lhs == null ? DateNowTimeSource_instance : tmp2_elvis_lhs;
    }
    tmp.k7_1 = tmp_0;
  }
  protoOf(MonotonicTimeSource).l7 = function () {
    return this.k7_1.l7();
  };
  protoOf(MonotonicTimeSource).m7 = function () {
    return new ValueTimeMark(this.l7());
  };
  protoOf(MonotonicTimeSource).n7 = function (timeMark) {
    return this.k7_1.n7(timeMark);
  };
  protoOf(MonotonicTimeSource).o7 = function (one, another) {
    return this.k7_1.o7(one, another);
  };
  var MonotonicTimeSource_instance;
  function MonotonicTimeSource_getInstance() {
    if (MonotonicTimeSource_instance == null)
      new MonotonicTimeSource();
    return MonotonicTimeSource_instance;
  }
  function Reading(components) {
    this.p7_1 = components;
  }
  protoOf(Reading).equals = function (other) {
    var tmp;
    if (other instanceof Reading) {
      tmp = contentEquals(this.p7_1, other.p7_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Reading).hashCode = function () {
    return contentHashCode(this.p7_1);
  };
  protoOf(Reading).toString = function () {
    return contentToString(this.p7_1);
  };
  function HrTimeSource(process) {
    this.q7_1 = process;
  }
  protoOf(HrTimeSource).l7 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(new Reading(this.q7_1.hrtime()));
  };
  protoOf(HrTimeSource).m7 = function () {
    return new ValueTimeMark(this.l7());
  };
  protoOf(HrTimeSource).n7 = function (timeMark) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.let' call
    var destruct = this.q7_1.hrtime((tmp instanceof Reading ? tmp : THROW_CCE()).p7_1);
    // Inline function 'kotlin.collections.component1' call
    var seconds = destruct[0];
    // Inline function 'kotlin.collections.component2' call
    var nanos = destruct[1];
    return Duration__plus_impl_yu9v8f(toDuration(seconds, DurationUnit_SECONDS_getInstance()), toDuration(nanos, DurationUnit_NANOSECONDS_getInstance()));
  };
  protoOf(HrTimeSource).o7 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var _destruct__k2r9zo = tmp instanceof Reading ? tmp : THROW_CCE();
    // Inline function 'kotlin.time.Reading.component1' call
    // Inline function 'kotlin.collections.component1' call
    var s1 = _destruct__k2r9zo.p7_1[0];
    // Inline function 'kotlin.time.Reading.component2' call
    // Inline function 'kotlin.collections.component2' call
    var n1 = _destruct__k2r9zo.p7_1[1];
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var _destruct__k2r9zo_0 = tmp_0 instanceof Reading ? tmp_0 : THROW_CCE();
    // Inline function 'kotlin.time.Reading.component1' call
    // Inline function 'kotlin.collections.component1' call
    var s2 = _destruct__k2r9zo_0.p7_1[0];
    // Inline function 'kotlin.time.Reading.component2' call
    // Inline function 'kotlin.collections.component2' call
    var n2 = _destruct__k2r9zo_0.p7_1[1];
    return Duration__plus_impl_yu9v8f(s1 === s2 && n1 === n2 ? Companion_getInstance_10().s7_1 : toDuration(s1 - s2, DurationUnit_SECONDS_getInstance()), toDuration(n1 - n2, DurationUnit_NANOSECONDS_getInstance()));
  };
  protoOf(HrTimeSource).toString = function () {
    return 'TimeSource(process.hrtime())';
  };
  function read($this) {
    return $this.x7_1.now();
  }
  function PerformanceTimeSource(performance) {
    this.x7_1 = performance;
  }
  protoOf(PerformanceTimeSource).l7 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(read(this));
  };
  protoOf(PerformanceTimeSource).m7 = function () {
    return new ValueTimeMark(this.l7());
  };
  protoOf(PerformanceTimeSource).n7 = function (timeMark) {
    Companion_getInstance_10();
    var tmp = read(this);
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.time.Companion.milliseconds' call
    var this_0 = tmp - (typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE());
    return toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
  };
  protoOf(PerformanceTimeSource).o7 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var ms1 = typeof tmp === 'number' ? tmp : THROW_CCE();
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var ms2 = typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE();
    var tmp_1;
    if (ms1 === ms2) {
      tmp_1 = Companion_getInstance_10().s7_1;
    } else {
      Companion_getInstance_10();
      // Inline function 'kotlin.time.Companion.milliseconds' call
      var this_0 = ms1 - ms2;
      tmp_1 = toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
    }
    return tmp_1;
  };
  protoOf(PerformanceTimeSource).toString = function () {
    return 'TimeSource(self.performance.now())';
  };
  function read_0($this) {
    return Date.now();
  }
  function DateNowTimeSource() {
  }
  protoOf(DateNowTimeSource).l7 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(read_0(this));
  };
  protoOf(DateNowTimeSource).m7 = function () {
    return new ValueTimeMark(this.l7());
  };
  protoOf(DateNowTimeSource).n7 = function (timeMark) {
    Companion_getInstance_10();
    var tmp = read_0(this);
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.time.Companion.milliseconds' call
    var this_0 = tmp - (typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE());
    return toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
  };
  protoOf(DateNowTimeSource).o7 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var ms1 = typeof tmp === 'number' ? tmp : THROW_CCE();
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var ms2 = typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE();
    var tmp_1;
    if (ms1 === ms2) {
      tmp_1 = Companion_getInstance_10().s7_1;
    } else {
      Companion_getInstance_10();
      // Inline function 'kotlin.time.Companion.milliseconds' call
      var this_0 = ms1 - ms2;
      tmp_1 = toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
    }
    return tmp_1;
  };
  protoOf(DateNowTimeSource).toString = function () {
    return 'TimeSource(Date.now())';
  };
  var DateNowTimeSource_instance;
  function DateNowTimeSource_getInstance() {
    return DateNowTimeSource_instance;
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).l1 = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.g();
      while (_iterator__ex2g4s.h()) {
        var element_0 = _iterator__ex2g4s.i();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).m1 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (!this.l1(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).q = function () {
    return this.k() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function IteratorImpl_0($outer) {
    this.z7_1 = $outer;
    this.y7_1 = 0;
  }
  protoOf(IteratorImpl_0).h = function () {
    return this.y7_1 < this.z7_1.k();
  };
  protoOf(IteratorImpl_0).i = function () {
    if (!this.h())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.y7_1;
    this.y7_1 = _unary__edvuaz + 1 | 0;
    return this.z7_1.j(_unary__edvuaz);
  };
  function ListIteratorImpl_0($outer, index) {
    this.c8_1 = $outer;
    IteratorImpl_0.call(this, $outer);
    Companion_instance_4.t2(index, this.c8_1.k());
    this.y7_1 = index;
  }
  protoOf(ListIteratorImpl_0).u2 = function () {
    return this.y7_1 > 0;
  };
  protoOf(ListIteratorImpl_0).v2 = function () {
    return this.y7_1;
  };
  protoOf(ListIteratorImpl_0).w2 = function () {
    if (!this.u2())
      throw NoSuchElementException_init_$Create$();
    this.y7_1 = this.y7_1 - 1 | 0;
    return this.c8_1.j(this.y7_1);
  };
  function Companion_4() {
    this.g2_1 = 2147483639;
  }
  protoOf(Companion_4).c3 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).t2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).h2 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_4).e7 = function (startIndex, endIndex, size) {
    if (startIndex < 0 || endIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
    }
    if (startIndex > endIndex) {
      throw IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
    }
  };
  protoOf(Companion_4).i5 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_4).h3 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.g();
    while (_iterator__ex2g4s.h()) {
      var e = _iterator__ex2g4s.i();
      var tmp = imul(31, hashCode);
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_4).g3 = function (c, other) {
    if (!(c.k() === other.k()))
      return false;
    var otherIterator = other.g();
    var _iterator__ex2g4s = c.g();
    while (_iterator__ex2g4s.h()) {
      var elem = _iterator__ex2g4s.i();
      var elemOther = otherIterator.i();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).g = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).p = function (index) {
    return new ListIteratorImpl_0(this, index);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.g3(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_4.h3(this);
  };
  function AbstractMap$values$1$iterator$1($entryIterator) {
    this.d8_1 = $entryIterator;
  }
  protoOf(AbstractMap$values$1$iterator$1).h = function () {
    return this.d8_1.h();
  };
  protoOf(AbstractMap$values$1$iterator$1).i = function () {
    return this.d8_1.i().o1();
  };
  function toString_2($this, entry) {
    return toString_3($this, entry.n1()) + '=' + toString_3($this, entry.o1());
  }
  function toString_3($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.t1();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (equals(element.n1(), key)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
  function Companion_5() {
  }
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_2(this$0, it);
    };
  }
  function AbstractMap$values$1(this$0) {
    this.e8_1 = this$0;
    AbstractCollection.call(this);
  }
  protoOf(AbstractMap$values$1).f4 = function (element) {
    return this.e8_1.q1(element);
  };
  protoOf(AbstractMap$values$1).l1 = function (element) {
    if (!true)
      return false;
    return this.f4(element);
  };
  protoOf(AbstractMap$values$1).g = function () {
    var entryIterator = this.e8_1.t1().g();
    return new AbstractMap$values$1$iterator$1(entryIterator);
  };
  protoOf(AbstractMap$values$1).k = function () {
    return this.e8_1.k();
  };
  function AbstractMap() {
    this.o3_1 = null;
    this.p3_1 = null;
  }
  protoOf(AbstractMap).p1 = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).q1 = function (value) {
    var tmp0 = this.t1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (equals(element.o1(), value)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).q3 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.n1();
    var value = entry.o1();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).r1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).p1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.k() === other.k()))
      return false;
    var tmp0 = other.t1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (!this.q3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).r1 = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.t1());
  };
  protoOf(AbstractMap).k = function () {
    return this.t1().k();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.t1();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  protoOf(AbstractMap).s1 = function () {
    if (this.p3_1 == null) {
      var tmp = this;
      tmp.p3_1 = new AbstractMap$values$1(this);
    }
    return ensureNotNull(this.p3_1);
  };
  function Companion_6() {
  }
  protoOf(Companion_6).s3 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = hashCode;
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_6).r3 = function (c, other) {
    if (!(c.k() === other.k()))
      return false;
    return c.m1(other);
  };
  var Companion_instance_6;
  function Companion_getInstance_6() {
    return Companion_instance_6;
  }
  function get_lastIndex_2(_this__u8e3s4) {
    return _this__u8e3s4.k() - 1 | 0;
  }
  function throwIndexOverflow() {
    throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.q()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.k();
    var destination = Array(size);
    var iterator = collection.g();
    var index = 0;
    while (iterator.h()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.i();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.f8_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.q();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).k = function () {
    return 0;
  };
  protoOf(EmptyList).q = function () {
    return true;
  };
  protoOf(EmptyList).g8 = function (element) {
    return false;
  };
  protoOf(EmptyList).l1 = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.g8(tmp);
  };
  protoOf(EmptyList).j = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).g = function () {
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).p = function (index) {
    if (!(index === 0))
      throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
    return EmptyIterator_instance;
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).h = function () {
    return false;
  };
  protoOf(EmptyIterator).u2 = function () {
    return false;
  };
  protoOf(EmptyIterator).v2 = function () {
    return 0;
  };
  protoOf(EmptyIterator).i = function () {
    throw NoSuchElementException_init_$Create$();
  };
  protoOf(EmptyIterator).w2 = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function listOfNotNull(element) {
    return !(element == null) ? listOf(element) : emptyList();
  }
  function get_indices_0(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.k() - 1 | 0);
  }
  function shuffled(_this__u8e3s4, random) {
    // Inline function 'kotlin.apply' call
    var this_0 = toMutableList_0(_this__u8e3s4);
    shuffle_0(this_0, random);
    return this_0;
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.k()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.j(0));
      default:
        return _this__u8e3s4;
    }
  }
  function throwCountOverflow() {
    throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.k();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function flatten(_this__u8e3s4) {
    var result = ArrayList_init_$Create$();
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      addAll(result, element);
    }
    return result;
  }
  function getOrImplicitDefault(_this__u8e3s4, key) {
    if (isInterface(_this__u8e3s4, MapWithDefault))
      return _this__u8e3s4.h8(key);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.getOrElseIfMissing' call
      var value = _this__u8e3s4.r1(key);
      if (value == null && !_this__u8e3s4.p1(key)) {
        throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
      } else {
        tmp$ret$0 = value;
        break $l$block_0;
      }
    }
    return tmp$ret$0;
  }
  function MapWithDefault() {
  }
  function getValue(_this__u8e3s4, key) {
    return getOrImplicitDefault(_this__u8e3s4, key);
  }
  function removeAll(_this__u8e3s4, predicate) {
    return filterInPlace(_this__u8e3s4, predicate, true);
  }
  function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
    if (!isInterface(_this__u8e3s4, RandomAccess)) {
      return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
    }
    var writeIndex = 0;
    var inductionVariable = 0;
    var last = get_lastIndex_2(_this__u8e3s4);
    if (inductionVariable <= last)
      $l$loop: do {
        var readIndex = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = _this__u8e3s4.j(readIndex);
        if (predicate(element) === predicateResultToRemove)
          continue $l$loop;
        if (!(writeIndex === readIndex)) {
          _this__u8e3s4.s(writeIndex, element);
        }
        writeIndex = writeIndex + 1 | 0;
      }
       while (!(readIndex === last));
    if (writeIndex < _this__u8e3s4.k()) {
      var inductionVariable_0 = get_lastIndex_2(_this__u8e3s4);
      var last_0 = writeIndex;
      if (last_0 <= inductionVariable_0)
        do {
          var removeIndex = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          _this__u8e3s4.o2(removeIndex);
        }
         while (!(removeIndex === last_0));
      return true;
    } else {
      return false;
    }
  }
  function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
    var result = false;
    // Inline function 'kotlin.with' call
    var $this$with = _this__u8e3s4.g();
    while ($this$with.h())
      if (predicate($this$with.i()) === predicateResultToRemove) {
        $this$with.m2();
        result = true;
      }
    return result;
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.o(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        if (_this__u8e3s4.f(item))
          result = true;
      }
      return result;
    }
  }
  function IntIterator() {
  }
  protoOf(IntIterator).i = function () {
    return this.i8();
  };
  function emptySet() {
    return EmptySet_getInstance();
  }
  function optimizeReadOnlySet(_this__u8e3s4) {
    switch (_this__u8e3s4.k()) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4.g().i());
      default:
        return _this__u8e3s4;
    }
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  function EmptySet() {
    EmptySet_instance = this;
    this.j8_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtSet) : false) {
      tmp = other.q();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).k = function () {
    return 0;
  };
  protoOf(EmptySet).q = function () {
    return true;
  };
  protoOf(EmptySet).g8 = function (element) {
    return false;
  };
  protoOf(EmptySet).l1 = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.g8(tmp);
  };
  protoOf(EmptySet).k8 = function (elements) {
    return elements.q();
  };
  protoOf(EmptySet).m1 = function (elements) {
    return this.k8(elements);
  };
  protoOf(EmptySet).g = function () {
    return EmptyIterator_instance;
  };
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance == null)
      new EmptySet();
    return EmptySet_instance;
  }
  function compareValues(a, b) {
    if (a == null)
      return b == null ? 0 : -1;
    if (b == null)
      return 1;
    return compareTo_0((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.l8_1 = entries;
  }
  protoOf(EnumEntriesList).k = function () {
    return this.l8_1.length;
  };
  protoOf(EnumEntriesList).j = function (index) {
    Companion_instance_4.c3(index, this.l8_1.length);
    return this.l8_1[index];
  };
  protoOf(EnumEntriesList).m8 = function (element) {
    if (element === null)
      return false;
    var target = getOrNull_0(this.l8_1, element.v1_1);
    return target === element;
  };
  protoOf(EnumEntriesList).l1 = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.m8(element instanceof Enum ? element : THROW_CCE());
  };
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Default() {
    Default_instance = this;
    Random.call(this);
    this.n8_1 = defaultPlatformRandom();
  }
  protoOf(Default).o8 = function (bitCount) {
    return this.n8_1.o8(bitCount);
  };
  protoOf(Default).i8 = function () {
    return this.n8_1.i8();
  };
  protoOf(Default).r = function (until) {
    return this.n8_1.r(until);
  };
  protoOf(Default).p8 = function (from, until) {
    return this.n8_1.p8(from, until);
  };
  protoOf(Default).q8 = function () {
    return this.n8_1.q8();
  };
  var Default_instance;
  function Default_getInstance() {
    if (Default_instance == null)
      new Default();
    return Default_instance;
  }
  function Random() {
    Default_getInstance();
  }
  protoOf(Random).i8 = function () {
    return this.o8(32);
  };
  protoOf(Random).r = function (until) {
    return this.p8(0, until);
  };
  protoOf(Random).p8 = function (from, until) {
    checkRangeBounds(from, until);
    var n = until - from | 0;
    if (n > 0 || n === -2147483648) {
      var tmp;
      if ((n & (-n | 0)) === n) {
        var bitCount = fastLog2(n);
        tmp = this.o8(bitCount);
      } else {
        var v;
        do {
          var bits = this.i8() >>> 1 | 0;
          v = bits % n | 0;
        }
         while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
        tmp = v;
      }
      var rnd = tmp;
      return from + rnd | 0;
    } else {
      while (true) {
        var rnd_0 = this.i8();
        if (from <= rnd_0 ? rnd_0 < until : false)
          return rnd_0;
      }
    }
  };
  protoOf(Random).q8 = function () {
    return this.o8(24) / 16777216;
  };
  function Random_0(seed) {
    return XorWowRandom_init_$Create$(seed, seed >> 31);
  }
  function checkRangeBounds(from, until) {
    // Inline function 'kotlin.require' call
    if (!(until > from)) {
      var message = boundsErrorMessage(from, until);
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function fastLog2(value) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return 31 - clz32(value) | 0;
  }
  function boundsErrorMessage(from, until) {
    return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
  }
  function takeUpperBits(_this__u8e3s4, bitCount) {
    return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
  }
  function XorWowRandom_init_$Init$(seed1, seed2, $this) {
    XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
    return $this;
  }
  function XorWowRandom_init_$Create$(seed1, seed2) {
    return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
  }
  function checkInvariants($this) {
    // Inline function 'kotlin.require' call
    if (!!(($this.r8_1 | $this.s8_1 | $this.t8_1 | $this.u8_1 | $this.v8_1) === 0)) {
      var message = 'Initial state must have at least one non-zero element.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
  }
  function Companion_7() {
    Companion_instance_7 = this;
    this.x8_1 = new Long(0, 0);
  }
  var Companion_instance_7;
  function Companion_getInstance_7() {
    if (Companion_instance_7 == null) {
      Default_getInstance();
      new Companion_7();
    }
    return Companion_instance_7;
  }
  function XorWowRandom(x, y, z, w, v, addend) {
    Companion_getInstance_7();
    Random.call(this);
    this.r8_1 = x;
    this.s8_1 = y;
    this.t8_1 = z;
    this.u8_1 = w;
    this.v8_1 = v;
    this.w8_1 = addend;
    checkInvariants(this);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.i8();
      }
       while (inductionVariable < 64);
  }
  protoOf(XorWowRandom).i8 = function () {
    var t = this.r8_1;
    t = t ^ (t >>> 2 | 0);
    this.r8_1 = this.s8_1;
    this.s8_1 = this.t8_1;
    this.t8_1 = this.u8_1;
    var v0 = this.v8_1;
    this.u8_1 = v0;
    t = t ^ t << 1 ^ v0 ^ v0 << 4;
    this.v8_1 = t;
    this.w8_1 = this.w8_1 + 362437 | 0;
    return t + this.w8_1 | 0;
  };
  protoOf(XorWowRandom).o8 = function (bitCount) {
    return takeUpperBits(this.i8(), bitCount);
  };
  function Companion_8() {
    Companion_instance_8 = this;
    this.t_1 = new IntRange(1, 0);
  }
  var Companion_instance_8;
  function Companion_getInstance_8() {
    if (Companion_instance_8 == null) {
      Companion_instance_9;
      new Companion_8();
    }
    return Companion_instance_8;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_8();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).b9 = function () {
    return this.v_1;
  };
  protoOf(IntRange).c9 = function () {
    return this.w_1;
  };
  protoOf(IntRange).q = function () {
    return this.v_1 > this.w_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.q() && other.q() || (this.v_1 === other.v_1 && this.w_1 === other.w_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.q() ? -1 : imul(31, this.v_1) + this.w_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.v_1 + '..' + this.w_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.d9_1 = step;
    this.e9_1 = last;
    this.f9_1 = this.d9_1 > 0 ? first <= last : first >= last;
    this.g9_1 = this.f9_1 ? first : this.e9_1;
  }
  protoOf(IntProgressionIterator).h = function () {
    return this.f9_1;
  };
  protoOf(IntProgressionIterator).i8 = function () {
    var value = this.g9_1;
    if (value === this.e9_1) {
      if (!this.f9_1)
        throw NoSuchElementException_init_$Create$();
      this.f9_1 = false;
    } else {
      this.g9_1 = this.g9_1 + this.d9_1 | 0;
    }
    return value;
  };
  function Companion_9() {
  }
  protoOf(Companion_9).u = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  var Companion_instance_9;
  function Companion_getInstance_9() {
    return Companion_instance_9;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.v_1 = start;
    this.w_1 = getProgressionLastElement(start, endInclusive, step);
    this.x_1 = step;
  }
  protoOf(IntProgression).g = function () {
    return new IntProgressionIterator(this.v_1, this.w_1, this.x_1);
  };
  protoOf(IntProgression).q = function () {
    return this.x_1 > 0 ? this.v_1 > this.w_1 : this.v_1 < this.w_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.q() && other.q() || (this.v_1 === other.v_1 && this.w_1 === other.w_1 && this.x_1 === other.x_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.q() ? -1 : imul(31, imul(31, this.v_1) + this.w_1 | 0) + this.x_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.x_1 > 0 ? '' + this.v_1 + '..' + this.w_1 + ' step ' + this.x_1 : '' + this.v_1 + ' downTo ' + this.w_1 + ' step ' + (-this.x_1 | 0);
  };
  function checkStepIsPositive(isPositive, step) {
    if (!isPositive)
      throw IllegalArgumentException_init_$Create$_0('Step must be positive, was: ' + toString_1(step) + '.');
  }
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.e(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.e(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.k6(element.z_1);
        else {
          _this__u8e3s4.e(toString_1(element));
        }
      }
    }
  }
  function digitToIntOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = digitOf(_this__u8e3s4, 10);
    var tmp;
    if (this_0 >= 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$1 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$1, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$5 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
    }
    return tmp;
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function numberFormatError(input) {
    throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    if (delimiters.length === 1) {
      return split_0(_this__u8e3s4, toString(delimiters[0]), ignoreCase, limit);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = substring_1(_this__u8e3s4, item);
      destination.f(tmp$ret$2);
    }
    return destination;
  }
  function indexOf_1(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
    requireNonNegativeLimit(limit);
    var currentOffset = 0;
    var nextIndex = indexOf_2(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    if (nextIndex === -1 || limit === 1) {
      return listOf(toString_1(_this__u8e3s4));
    }
    var isLimited = limit > 0;
    var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
    $l$loop: do {
      var tmp2 = currentOffset;
      // Inline function 'kotlin.text.substring' call
      var endIndex = nextIndex;
      var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
      result.f(tmp$ret$0);
      currentOffset = nextIndex + delimiter.length | 0;
      if (isLimited && result.k() === (limit - 1 | 0))
        break $l$loop;
      nextIndex = indexOf_2(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    }
     while (!(nextIndex === -1));
    var tmp2_0 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = charSequenceLength(_this__u8e3s4);
    var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
    result.f(tmp$ret$1);
    return result;
  }
  function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    requireNonNegativeLimit(limit);
    return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimiters, ignoreCase));
  }
  function substring_1(_this__u8e3s4, range) {
    return toString_1(charSequenceSubSequence(_this__u8e3s4, range.b9(), range.c9() + 1 | 0));
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_3(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function requireNonNegativeLimit(limit) {
    // Inline function 'kotlin.require' call
    if (!(limit >= 0)) {
      var message = 'Limit must be non-negative, but was ' + limit;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function indexOf_2(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_3(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(string, startIndex);
    }
    return tmp;
  }
  function calcNext($this) {
    if ($this.j9_1 < 0) {
      $this.h9_1 = 0;
      $this.k9_1 = null;
    } else {
      var tmp;
      var tmp_0;
      if ($this.m9_1.p9_1 > 0) {
        $this.l9_1 = $this.l9_1 + 1 | 0;
        tmp_0 = $this.l9_1 >= $this.m9_1.p9_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        tmp = $this.j9_1 > charSequenceLength($this.m9_1.n9_1);
      }
      if (tmp) {
        $this.k9_1 = numberRangeToNumber($this.i9_1, get_lastIndex_3($this.m9_1.n9_1));
        $this.j9_1 = -1;
      } else {
        var match = $this.m9_1.q9_1($this.m9_1.n9_1, $this.j9_1);
        if (match == null) {
          $this.k9_1 = numberRangeToNumber($this.i9_1, get_lastIndex_3($this.m9_1.n9_1));
          $this.j9_1 = -1;
        } else {
          var index = match.t9();
          var length = match.u9();
          $this.k9_1 = until($this.i9_1, index);
          $this.i9_1 = index + length | 0;
          $this.j9_1 = $this.i9_1 + (length === 0 ? 1 : 0) | 0;
        }
      }
      $this.h9_1 = 1;
    }
  }
  function DelimitedRangesSequence$iterator$1(this$0) {
    this.m9_1 = this$0;
    this.h9_1 = -1;
    this.i9_1 = coerceIn(this$0.o9_1, 0, charSequenceLength(this$0.n9_1));
    this.j9_1 = this.i9_1;
    this.k9_1 = null;
    this.l9_1 = 0;
  }
  protoOf(DelimitedRangesSequence$iterator$1).i = function () {
    if (this.h9_1 === -1) {
      calcNext(this);
    }
    if (this.h9_1 === 0)
      throw NoSuchElementException_init_$Create$();
    var tmp = this.k9_1;
    var result = tmp instanceof IntRange ? tmp : THROW_CCE();
    this.k9_1 = null;
    this.h9_1 = -1;
    return result;
  };
  protoOf(DelimitedRangesSequence$iterator$1).h = function () {
    if (this.h9_1 === -1) {
      calcNext(this);
    }
    return this.h9_1 === 1;
  };
  function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
    this.n9_1 = input;
    this.o9_1 = startIndex;
    this.p9_1 = limit;
    this.q9_1 = getNextMatch;
  }
  protoOf(DelimitedRangesSequence).g = function () {
    return new DelimitedRangesSequence$iterator$1(this);
  };
  function get_lastIndex_3(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function indexOf_3(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
    last = last === VOID ? false : last;
    var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_3(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
    var tmp;
    if (typeof _this__u8e3s4 === 'string') {
      tmp = typeof other === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable = indices.v_1;
      var last_0 = indices.w_1;
      var step = indices.x_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
            return index;
        }
         while (!(index === last_0));
    } else {
      var inductionVariable_0 = indices.v_1;
      var last_1 = indices.w_1;
      var step_0 = indices.x_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
            return index_0;
        }
         while (!(index_0 === last_1));
    }
    return -1;
  }
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function padStart(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
  }
  function padStart_0(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    if (length < 0)
      throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
    if (length <= charSequenceLength(_this__u8e3s4))
      return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
    var sb = StringBuilder_init_$Create$(length);
    var inductionVariable = 1;
    var last = length - charSequenceLength(_this__u8e3s4) | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sb.k6(padChar);
      }
       while (!(i === last));
    sb.e(_this__u8e3s4);
    return sb;
  }
  function rangesDelimitedBy$lambda($delimiters, $ignoreCase) {
    return function ($this$DelimitedRangesSequence, currentIndex) {
      // Inline function 'kotlin.let' call
      var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
      return it < 0 ? null : to(it, 1);
    };
  }
  function _Duration___init__impl__kdtzql(rawValue) {
    return rawValue;
  }
  function _get_rawValue__5zfu4e($this) {
    return $this;
  }
  function _get_value__a43j40_0($this) {
    return shiftRight(_get_rawValue__5zfu4e($this), 1);
  }
  function isInNanos($this) {
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    return (convertToInt(_get_rawValue__5zfu4e($this)) & 1) === 0;
  }
  function isInMillis($this) {
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    return (convertToInt(_get_rawValue__5zfu4e($this)) & 1) === 1;
  }
  function _get_storageUnit__szjgha($this) {
    return isInNanos($this) ? DurationUnit_NANOSECONDS_getInstance() : DurationUnit_MILLISECONDS_getInstance();
  }
  function Companion_10() {
    Companion_instance_10 = this;
    this.s7_1 = _Duration___init__impl__kdtzql(new Long(0, 0));
    this.t7_1 = durationOfMillis(new Long(-1, 1073741823));
    this.u7_1 = durationOfMillis(new Long(1, -1073741824));
    this.v7_1 = new Long(-16162, 2147483647);
    this.w7_1 = _Duration___init__impl__kdtzql(new Long(-16162, 2147483647));
  }
  protoOf(Companion_10).v9 = function (rawValue) {
    // Inline function 'kotlin.apply' call
    var this_0 = new Duration(_Duration___init__impl__kdtzql(rawValue));
    var $this$apply = this_0.r7_1;
    // Inline function 'kotlin.time.durationAssertionsEnabled' call
    if (true) {
      if (isInNanos($this$apply)) {
        var containsArg = _get_value__a43j40_0($this$apply);
        if (!(compare(new Long(387905, -1073741824), containsArg) <= 0 ? compare(containsArg, new Long(-387905, 1073741823)) <= 0 : false))
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ns is out of nanoseconds range');
      } else {
        var tmp;
        // Inline function 'kotlin.time.isFiniteMillis' call
        var this_1 = _get_value__a43j40_0($this$apply);
        if (!(compare(new Long(1, -1073741824), this_1) < 0 && compare(this_1, new Long(-1, 1073741823)) < 0)) {
          // Inline function 'kotlin.time.isInfiniteMillis' call
          var this_2 = _get_value__a43j40_0($this$apply);
          tmp = !(equalsLong(this_2, new Long(-1, 1073741823)) || equalsLong(this_2, new Long(1, -1073741824)));
        } else {
          tmp = false;
        }
        if (tmp)
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ms is out of milliseconds range');
        var containsArg_0 = _get_value__a43j40_0($this$apply);
        if (compare(new Long(1108857478, -1074), containsArg_0) <= 0 ? compare(containsArg_0, new Long(-1108857478, 1073)) <= 0 : false)
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ms is denormalized');
      }
    }
    return this_0.r7_1;
  };
  var Companion_instance_10;
  function Companion_getInstance_10() {
    if (Companion_instance_10 == null)
      new Companion_10();
    return Companion_instance_10;
  }
  function Duration__unaryMinus_impl_x2k1y0($this) {
    var tmp = negate(_get_value__a43j40_0($this));
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp$ret$0 = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    return durationOf(tmp, tmp$ret$0);
  }
  function Duration__plus_impl_yu9v8f($this, other) {
    var tmp;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp_0 = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    if (tmp_0 === (convertToInt(_get_rawValue__5zfu4e(other)) & 1)) {
      var tmp_1;
      if (isInNanos($this)) {
        tmp_1 = durationOfNanosNormalized(add(_get_value__a43j40_0($this), _get_value__a43j40_0(other)));
      } else {
        // Inline function 'kotlin.let' call
        var it = addMillisWithoutOverflow(_get_value__a43j40_0($this), _get_value__a43j40_0(other));
        var tmp_2;
        if (equalsLong(it, new Long(-16162, 2147483647))) {
          throw IllegalArgumentException_init_$Create$_0('Summing infinite durations of different signs yields an undefined result.');
        } else {
          // Inline function 'kotlin.time.isInfiniteMillis' call
          if (equalsLong(it, new Long(-1, 1073741823)) || equalsLong(it, new Long(1, -1073741824))) {
            tmp_2 = durationOfMillis(it);
          } else {
            tmp_2 = durationOfMillisNormalized(it);
          }
        }
        tmp_1 = tmp_2;
      }
      tmp = tmp_1;
    } else {
      if (isInMillis($this)) {
        tmp = addValuesMixedRanges($this, _get_value__a43j40_0($this), _get_value__a43j40_0(other));
      } else {
        tmp = addValuesMixedRanges($this, _get_value__a43j40_0(other), _get_value__a43j40_0($this));
      }
    }
    return tmp;
  }
  function addValuesMixedRanges($this, thisMillis, otherNanos) {
    var otherMillis = nanosToMillis(otherNanos);
    var resultMillis = addMillisWithoutOverflow(thisMillis, otherMillis);
    var tmp;
    if (compare(new Long(1108857478, -1074), resultMillis) <= 0 ? compare(resultMillis, new Long(-1108857478, 1073)) <= 0 : false) {
      var otherNanoRemainder = subtract(otherNanos, millisToNanos(otherMillis));
      tmp = durationOfNanos(add(millisToNanos(resultMillis), otherNanoRemainder));
    } else {
      tmp = durationOfMillis(resultMillis);
    }
    return tmp;
  }
  function Duration__isNegative_impl_pbysfa($this) {
    return compare(_get_rawValue__5zfu4e($this), new Long(0, 0)) < 0;
  }
  function Duration__isInfinite_impl_tsn9y3($this) {
    return equalsLong(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(Companion_getInstance_10().t7_1)) || equalsLong(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(Companion_getInstance_10().u7_1));
  }
  function Duration__isFinite_impl_rzjsps($this) {
    return !Duration__isInfinite_impl_tsn9y3($this);
  }
  function _Duration___get_absoluteValue__impl__vr7i6w($this) {
    return Duration__isNegative_impl_pbysfa($this) ? Duration__unaryMinus_impl_x2k1y0($this) : $this;
  }
  function Duration__compareTo_impl_pchp0f($this, other) {
    var compareBits = bitwiseXor(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(other));
    if (compare(compareBits, new Long(0, 0)) < 0 || (convertToInt(compareBits) & 1) === 0)
      return _get_rawValue__5zfu4e($this).d2(_get_rawValue__5zfu4e(other));
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var r = tmp - (convertToInt(_get_rawValue__5zfu4e(other)) & 1) | 0;
    return Duration__isNegative_impl_pbysfa($this) ? -r | 0 : r;
  }
  function Duration__compareTo_impl_pchp0f_0($this, other) {
    return Duration__compareTo_impl_pchp0f($this.r7_1, other instanceof Duration ? other.r7_1 : THROW_CCE());
  }
  function _Duration___get_hoursComponent__impl__7hllxa($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeHours__impl__kb9f3j($this);
      var tmp$ret$0 = modulo(this_0, fromInt(24));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_minutesComponent__impl__ctvd8u($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeMinutes__impl__dognoh($this);
      var tmp$ret$0 = modulo(this_0, fromInt(60));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_secondsComponent__impl__if34a6($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeSeconds__impl__hpy7b3($this);
      var tmp$ret$0 = modulo(this_0, fromInt(60));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_nanosecondsComponent__impl__nh19kq($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else if (isInMillis($this)) {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _get_value__a43j40_0($this);
      var tmp$ret$0 = modulo(this_0, fromInt(1000));
      tmp = convertToInt(millisToNanos(tmp$ret$0));
    } else {
      var tmp0 = _get_value__a43j40_0($this);
      // Inline function 'kotlin.Long.rem' call
      var other = 1000000000;
      var tmp$ret$1 = modulo(tmp0, fromInt(other));
      tmp = convertToInt(tmp$ret$1);
    }
    return tmp;
  }
  function Duration__toLong_impl_shr43i($this, unit) {
    var tmp0_subject = _get_rawValue__5zfu4e($this);
    return equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_10().t7_1)) ? new Long(-1, 2147483647) : equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_10().u7_1)) ? new Long(0, -2147483648) : convertDurationUnit_0(_get_value__a43j40_0($this), _get_storageUnit__szjgha($this), unit);
  }
  function _Duration___get_inWholeDays__impl__7bvpxz($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_DAYS_getInstance());
  }
  function _Duration___get_inWholeHours__impl__kb9f3j($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_HOURS_getInstance());
  }
  function _Duration___get_inWholeMinutes__impl__dognoh($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_MINUTES_getInstance());
  }
  function _Duration___get_inWholeSeconds__impl__hpy7b3($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_SECONDS_getInstance());
  }
  function _Duration___get_inWholeMilliseconds__impl__msfiry($this) {
    return isInMillis($this) && Duration__isFinite_impl_rzjsps($this) ? _get_value__a43j40_0($this) : Duration__toLong_impl_shr43i($this, DurationUnit_MILLISECONDS_getInstance());
  }
  function _Duration___get_inWholeMicroseconds__impl__8oe8vv($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_MICROSECONDS_getInstance());
  }
  function Duration__toString_impl_8d916b($this) {
    var tmp0_subject = _get_rawValue__5zfu4e($this);
    var tmp;
    if (equalsLong(tmp0_subject, new Long(0, 0))) {
      tmp = '0s';
    } else if (equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_10().t7_1))) {
      tmp = 'Infinity';
    } else if (equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_10().u7_1))) {
      tmp = '-Infinity';
    } else {
      var isNegative = Duration__isNegative_impl_pbysfa($this);
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder_init_$Create$_0();
      if (isNegative) {
        this_0.k6(_Char___init__impl__6a9atx(45));
      }
      // Inline function 'kotlin.time.Duration.toComponents' call
      var this_1 = _Duration___get_absoluteValue__impl__vr7i6w($this);
      var tmp0 = _Duration___get_inWholeDays__impl__7bvpxz(this_1);
      var tmp2 = _Duration___get_hoursComponent__impl__7hllxa(this_1);
      var tmp4 = _Duration___get_minutesComponent__impl__ctvd8u(this_1);
      var tmp6 = _Duration___get_secondsComponent__impl__if34a6(this_1);
      var nanoseconds = _Duration___get_nanosecondsComponent__impl__nh19kq(this_1);
      var hasDays = !equalsLong(tmp0, new Long(0, 0));
      var hasHours = !(tmp2 === 0);
      var hasMinutes = !(tmp4 === 0);
      var hasSeconds = !(tmp6 === 0) || !(nanoseconds === 0);
      var components = 0;
      if (hasDays) {
        this_0.b7(tmp0).k6(_Char___init__impl__6a9atx(100));
        components = components + 1 | 0;
      }
      if (hasHours || (hasDays && (hasMinutes || hasSeconds))) {
        var _unary__edvuaz = components;
        components = _unary__edvuaz + 1 | 0;
        if (_unary__edvuaz > 0) {
          this_0.k6(_Char___init__impl__6a9atx(32));
        }
        this_0.a7(tmp2).k6(_Char___init__impl__6a9atx(104));
      }
      if (hasMinutes || (hasSeconds && (hasHours || hasDays))) {
        var _unary__edvuaz_0 = components;
        components = _unary__edvuaz_0 + 1 | 0;
        if (_unary__edvuaz_0 > 0) {
          this_0.k6(_Char___init__impl__6a9atx(32));
        }
        this_0.a7(tmp4).k6(_Char___init__impl__6a9atx(109));
      }
      if (hasSeconds) {
        var _unary__edvuaz_1 = components;
        components = _unary__edvuaz_1 + 1 | 0;
        if (_unary__edvuaz_1 > 0) {
          this_0.k6(_Char___init__impl__6a9atx(32));
        }
        if (!(tmp6 === 0) || hasDays || hasHours || hasMinutes) {
          appendFractional($this, this_0, tmp6, nanoseconds, 9, 's', false);
        } else if (nanoseconds >= 1000000) {
          appendFractional($this, this_0, nanoseconds / 1000000 | 0, nanoseconds % 1000000 | 0, 6, 'ms', false);
        } else if (nanoseconds >= 1000) {
          appendFractional($this, this_0, nanoseconds / 1000 | 0, nanoseconds % 1000 | 0, 3, 'us', false);
        } else
          this_0.a7(nanoseconds).j6('ns');
      }
      if (isNegative && components > 1) {
        this_0.c7(1, _Char___init__impl__6a9atx(40)).k6(_Char___init__impl__6a9atx(41));
      }
      tmp = this_0.toString();
    }
    return tmp;
  }
  function appendFractional($this, $receiver, whole, fractional, fractionalSize, unit, isoZeroes) {
    $receiver.a7(whole);
    if (!(fractional === 0)) {
      $receiver.k6(_Char___init__impl__6a9atx(46));
      var fracString = padStart(fractional.toString(), fractionalSize, _Char___init__impl__6a9atx(48));
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.text.indexOfLast' call
        var inductionVariable = charSequenceLength(fracString) - 1 | 0;
        if (0 <= inductionVariable)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + -1 | 0;
            if (!(charSequenceGet(fracString, index) === _Char___init__impl__6a9atx(48))) {
              tmp$ret$0 = index;
              break $l$block;
            }
          }
           while (0 <= inductionVariable);
        tmp$ret$0 = -1;
      }
      var nonZeroDigits = tmp$ret$0 + 1 | 0;
      if (!isoZeroes && nonZeroDigits < 3) {
        // Inline function 'kotlin.text.appendRange' call
        $receiver.d7(fracString, 0, nonZeroDigits);
      } else {
        // Inline function 'kotlin.text.appendRange' call
        var endIndex = imul((nonZeroDigits + 2 | 0) / 3 | 0, 3);
        $receiver.d7(fracString, 0, endIndex);
      }
    }
    $receiver.j6(unit);
  }
  function Duration__hashCode_impl_u4exz6($this) {
    return $this.hashCode();
  }
  function Duration__equals_impl_ygj6w6($this, other) {
    if (!(other instanceof Duration))
      return false;
    var tmp0_other_with_cast = other.r7_1;
    if (!equalsLong($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function Duration(rawValue) {
    Companion_getInstance_10();
    this.r7_1 = rawValue;
  }
  protoOf(Duration).w9 = function (other) {
    return Duration__compareTo_impl_pchp0f(this.r7_1, other);
  };
  protoOf(Duration).d = function (other) {
    return Duration__compareTo_impl_pchp0f_0(this, other);
  };
  protoOf(Duration).toString = function () {
    return Duration__toString_impl_8d916b(this.r7_1);
  };
  protoOf(Duration).hashCode = function () {
    return Duration__hashCode_impl_u4exz6(this.r7_1);
  };
  protoOf(Duration).equals = function (other) {
    return Duration__equals_impl_ygj6w6(this.r7_1, other);
  };
  function durationOfMillis(normalMillis) {
    var tmp = Companion_getInstance_10();
    // Inline function 'kotlin.Long.plus' call
    var this_0 = shiftLeft(normalMillis, 1);
    var tmp$ret$0 = add(this_0, fromInt(1));
    return tmp.v9(tmp$ret$0);
  }
  function toDuration(_this__u8e3s4, unit) {
    var valueInNs = convertDurationUnit(_this__u8e3s4, unit, DurationUnit_NANOSECONDS_getInstance());
    // Inline function 'kotlin.require' call
    if (!!isNaN_0(valueInNs)) {
      var message = 'Duration value cannot be NaN.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var nanos = roundToLong(valueInNs);
    var tmp;
    if (compare(new Long(387905, -1073741824), nanos) <= 0 ? compare(nanos, new Long(-387905, 1073741823)) <= 0 : false) {
      tmp = durationOfNanos(nanos);
    } else {
      var millis = roundToLong(convertDurationUnit(_this__u8e3s4, unit, DurationUnit_MILLISECONDS_getInstance()));
      tmp = durationOfMillisNormalized(millis);
    }
    return tmp;
  }
  function durationOf(normalValue, unitDiscriminator) {
    var tmp = Companion_getInstance_10();
    // Inline function 'kotlin.Long.plus' call
    var this_0 = shiftLeft(normalValue, 1);
    var tmp$ret$0 = add(this_0, fromInt(unitDiscriminator));
    return tmp.v9(tmp$ret$0);
  }
  function durationOfNanosNormalized(nanos) {
    var tmp;
    if (compare(new Long(387905, -1073741824), nanos) <= 0 ? compare(nanos, new Long(-387905, 1073741823)) <= 0 : false) {
      tmp = durationOfNanos(nanos);
    } else {
      tmp = durationOfMillis(nanosToMillis(nanos));
    }
    return tmp;
  }
  function addMillisWithoutOverflow(_this__u8e3s4, other) {
    var tmp;
    // Inline function 'kotlin.time.isInfiniteMillis' call
    if (equalsLong(_this__u8e3s4, new Long(-1, 1073741823)) || equalsLong(_this__u8e3s4, new Long(1, -1073741824))) {
      var tmp_0;
      var tmp_1;
      // Inline function 'kotlin.time.isFiniteMillis' call
      if (compare(new Long(1, -1073741824), other) < 0 && compare(other, new Long(-1, 1073741823)) < 0) {
        tmp_1 = true;
      } else {
        // Inline function 'kotlin.time.sameSign' call
        tmp_1 = compare(bitwiseXor(_this__u8e3s4, other), new Long(0, 0)) >= 0;
      }
      if (tmp_1) {
        tmp_0 = _this__u8e3s4;
      } else {
        tmp_0 = new Long(-16162, 2147483647);
      }
      tmp = tmp_0;
    } else {
      // Inline function 'kotlin.time.isInfiniteMillis' call
      if (equalsLong(other, new Long(-1, 1073741823)) || equalsLong(other, new Long(1, -1073741824))) {
        tmp = other;
      } else {
        tmp = coerceIn_2(add(_this__u8e3s4, other), new Long(1, -1073741824), new Long(-1, 1073741823));
      }
    }
    return tmp;
  }
  function durationOfMillisNormalized(millis) {
    var tmp;
    if (compare(new Long(1108857478, -1074), millis) <= 0 ? compare(millis, new Long(-1108857478, 1073)) <= 0 : false) {
      tmp = durationOfNanos(millisToNanos(millis));
    } else {
      tmp = durationOfMillis(coerceIn_2(millis, new Long(1, -1073741824), new Long(-1, 1073741823)));
    }
    return tmp;
  }
  function nanosToMillis(nanos) {
    // Inline function 'kotlin.Long.div' call
    return divide(nanos, fromInt(1000000));
  }
  function millisToNanos(millis) {
    // Inline function 'kotlin.Long.times' call
    return multiply(millis, fromInt(1000000));
  }
  function durationOfNanos(normalNanos) {
    return Companion_getInstance_10().v9(shiftLeft(normalNanos, 1));
  }
  function _ValueTimeMark___init__impl__uyfl2m(reading) {
    return reading;
  }
  function _ValueTimeMark___get_reading__impl__5qz8rd($this) {
    return $this;
  }
  function ValueTimeMark__elapsedNow_impl_eonqvs($this) {
    return MonotonicTimeSource_getInstance().n7($this);
  }
  function ValueTimeMark__minus_impl_f87sko($this, other) {
    if (!(other instanceof ValueTimeMark))
      throw IllegalArgumentException_init_$Create$_0('Subtracting or comparing time marks from different time sources is not possible: ' + ValueTimeMark__toString_impl_ow3ax6($this) + ' and ' + toString_1(other));
    return ValueTimeMark__minus_impl_f87sko_0($this, other.x9_1);
  }
  function ValueTimeMark__minus_impl_f87sko_0($this, other) {
    return MonotonicTimeSource_getInstance().o7($this, other);
  }
  function ValueTimeMark__toString_impl_ow3ax6($this) {
    return 'ValueTimeMark(reading=' + toString_1($this) + ')';
  }
  function ValueTimeMark__hashCode_impl_oduu93($this) {
    return hashCode_0($this);
  }
  function ValueTimeMark__equals_impl_uc54jh($this, other) {
    if (!(other instanceof ValueTimeMark))
      return false;
    var tmp0_other_with_cast = other.x9_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function ValueTimeMark__compareTo_impl_uoccns($this, other) {
    return $this.y9((!(other == null) ? isInterface(other, ComparableTimeMark) : false) ? other : THROW_CCE());
  }
  function ValueTimeMark(reading) {
    this.x9_1 = reading;
  }
  protoOf(ValueTimeMark).z9 = function () {
    return ValueTimeMark__elapsedNow_impl_eonqvs(this.x9_1);
  };
  protoOf(ValueTimeMark).aa = function (other) {
    return ValueTimeMark__minus_impl_f87sko(this.x9_1, other);
  };
  protoOf(ValueTimeMark).toString = function () {
    return ValueTimeMark__toString_impl_ow3ax6(this.x9_1);
  };
  protoOf(ValueTimeMark).hashCode = function () {
    return ValueTimeMark__hashCode_impl_oduu93(this.x9_1);
  };
  protoOf(ValueTimeMark).equals = function (other) {
    return ValueTimeMark__equals_impl_uc54jh(this.x9_1, other);
  };
  protoOf(ValueTimeMark).d = function (other) {
    return ValueTimeMark__compareTo_impl_uoccns(this, other);
  };
  function Monotonic() {
  }
  protoOf(Monotonic).l7 = function () {
    return MonotonicTimeSource_getInstance().l7();
  };
  protoOf(Monotonic).toString = function () {
    return toString_1(MonotonicTimeSource_getInstance());
  };
  var Monotonic_instance;
  function Monotonic_getInstance() {
    return Monotonic_instance;
  }
  function ComparableTimeMark() {
  }
  function UnsafeLazyImpl(initializer) {
    this.ba_1 = initializer;
    this.ca_1 = UNINITIALIZED_VALUE_instance;
  }
  protoOf(UnsafeLazyImpl).o1 = function () {
    if (this.ca_1 === UNINITIALIZED_VALUE_instance) {
      this.ca_1 = ensureNotNull(this.ba_1)();
      this.ba_1 = null;
    }
    return this.ca_1;
  };
  protoOf(UnsafeLazyImpl).da = function () {
    return !(this.ca_1 === UNINITIALIZED_VALUE_instance);
  };
  protoOf(UnsafeLazyImpl).toString = function () {
    return this.da() ? toString_0(this.o1()) : 'Lazy value not initialized yet.';
  };
  function UNINITIALIZED_VALUE() {
  }
  var UNINITIALIZED_VALUE_instance;
  function UNINITIALIZED_VALUE_getInstance() {
    return UNINITIALIZED_VALUE_instance;
  }
  function Pair(first, second) {
    this.r9_1 = first;
    this.s9_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.r9_1) + ', ' + toString_0(this.s9_1) + ')';
  };
  protoOf(Pair).t9 = function () {
    return this.r9_1;
  };
  protoOf(Pair).u9 = function () {
    return this.s9_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.r9_1 == null ? 0 : hashCode_0(this.r9_1);
    result = imul(result, 31) + (this.s9_1 == null ? 0 : hashCode_0(this.s9_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.r9_1, other.r9_1))
      return false;
    if (!equals(this.s9_1, other.s9_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function _UShort___init__impl__jigrne(data) {
    return data;
  }
  function _UShort___get_data__impl__g0245($this) {
    return $this;
  }
  function ride($this, i, id, tape) {
    var inductionVariable = 0;
    var last = $this.za();
    if (inductionVariable < last)
      $l$loop: do {
        var s = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = $this.ab(s);
        if (c < 0 || !($this.ua_1[c] === $this.jb_1[i]))
          continue $l$loop;
        $this.ua_1[c] = -1;
        $this.nb_1 = $this.nb_1 + 1 | 0;
        var _array__4zh2yp = $this.kb_1;
        _array__4zh2yp[i] = _array__4zh2yp[i] - 1 | 0;
        if (tape == null)
          null;
        else {
          tape.rb(1, id, c, s);
        }
        if ($this.kb_1[i] === 0) {
          if ($this.lb_1[i] >= 0) {
            $this.jb_1[i] = $this.lb_1[i];
            $this.kb_1[i] = $this.mb_1[i];
            $this.lb_1[i] = -1;
            $this.mb_1[i] = 0;
            if (tape == null)
              null;
            else {
              tape.rb(2, id, $this.jb_1[i], s);
            }
          } else {
            if (tape == null)
              null;
            else {
              tape.rb(3, id, s, $this.jb_1[i]);
            }
            $this.sb(i);
            return Unit_instance;
          }
        }
      }
       while (inductionVariable < last);
    if (!(i === 8)) {
      if (tape == null)
        null;
      else {
        tape.tb(5, id, i);
      }
    }
  }
  function reach($this) {
    var r = new Int32Array(16);
    var inductionVariable = 0;
    var last = $this.za();
    if (inductionVariable < last)
      do {
        var s = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = $this.ab(s);
        if (c >= 0) {
          var _index_0__fvwizt = $this.ua_1[c];
          r[_index_0__fvwizt] = r[_index_0__fvwizt] + 1 | 0;
        }
      }
       while (inductionVariable < last);
    return r;
  }
  function Companion_11() {
    this.ub_1 = 8;
  }
  var Companion_instance_11;
  function Companion_getInstance_11() {
    return Companion_instance_11;
  }
  function Belt(weave) {
    Spools.call(this, weave);
    this.sa_1 = weave.xb_1;
    this.ta_1 = weave.yb_1;
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.ua_1 = weave.zb_1.slice();
    this.va_1 = new Int32Array(this.sa_1);
    var tmp_0 = this;
    var tmp_1 = 0;
    var tmp_2 = this.sa_1;
    var tmp_3 = new Int32Array(tmp_2);
    while (tmp_1 < tmp_2) {
      tmp_3[tmp_1] = this.ta_1 - 1 | 0;
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.wa_1 = tmp_3;
    this.xa_1 = new Int32Array(this.ta_1);
    var tmp_4 = this;
    var tmp_5 = 0;
    var tmp_6 = this.ta_1;
    var tmp_7 = new Int32Array(tmp_6);
    while (tmp_5 < tmp_6) {
      tmp_7[tmp_5] = this.sa_1 - 1 | 0;
      tmp_5 = tmp_5 + 1 | 0;
    }
    tmp_4.ya_1 = tmp_7;
  }
  protoOf(Belt).za = function () {
    return imul(2, this.sa_1 + this.ta_1 | 0);
  };
  protoOf(Belt).dc = function (cell) {
    return this.ua_1[cell] >= 0;
  };
  protoOf(Belt).ec = function () {
    // Inline function 'kotlin.also' call
    var this_0 = new Belt(this.bb_1);
    this_0.fc(this);
    var tmp0 = this.ua_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this_0.ua_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    var tmp0_0 = this.va_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this_0.va_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = this.wa_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this_0.wa_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
    var tmp0_2 = this.xa_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_2 = this_0.xa_1;
    var endIndex_2 = tmp0_2.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = tmp0_2;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_2, destination_2, 0, 0, endIndex_2);
    var tmp0_3 = this.ya_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_3 = this_0.ya_1;
    var endIndex_3 = tmp0_3.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_3 = tmp0_3;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_3, destination_3, 0, 0, endIndex_3);
    return this_0;
  };
  protoOf(Belt).ab = function (s) {
    var tmp;
    if (s < this.sa_1) {
      while (this.va_1[s] < this.ta_1 && this.ua_1[imul(this.va_1[s], this.sa_1) + s | 0] < 0) {
        var _array__4zh2yp = this.va_1;
        _array__4zh2yp[s] = _array__4zh2yp[s] + 1 | 0;
      }
      tmp = this.va_1[s] < this.ta_1 ? imul(this.va_1[s], this.sa_1) + s | 0 : -1;
    } else if (s < (this.sa_1 + this.ta_1 | 0)) {
      var r = s - this.sa_1 | 0;
      while (this.ya_1[r] >= 0 && this.ua_1[imul(r, this.sa_1) + this.ya_1[r] | 0] < 0) {
        var _array__4zh2yp_0 = this.ya_1;
        _array__4zh2yp_0[r] = _array__4zh2yp_0[r] - 1 | 0;
      }
      tmp = this.ya_1[r] >= 0 ? imul(r, this.sa_1) + this.ya_1[r] | 0 : -1;
    } else if (s < (imul(2, this.sa_1) + this.ta_1 | 0)) {
      var c = ((imul(2, this.sa_1) + this.ta_1 | 0) - 1 | 0) - s | 0;
      while (this.wa_1[c] >= 0 && this.ua_1[imul(this.wa_1[c], this.sa_1) + c | 0] < 0) {
        var _array__4zh2yp_1 = this.wa_1;
        _array__4zh2yp_1[c] = _array__4zh2yp_1[c] - 1 | 0;
      }
      tmp = this.wa_1[c] >= 0 ? imul(this.wa_1[c], this.sa_1) + c | 0 : -1;
    } else {
      var r_0 = (this.za() - 1 | 0) - s | 0;
      while (this.xa_1[r_0] < this.sa_1 && this.ua_1[imul(r_0, this.sa_1) + this.xa_1[r_0] | 0] < 0) {
        var _array__4zh2yp_2 = this.xa_1;
        _array__4zh2yp_2[r_0] = _array__4zh2yp_2[r_0] + 1 | 0;
      }
      tmp = this.xa_1[r_0] < this.sa_1 ? imul(r_0, this.sa_1) + this.xa_1[r_0] | 0 : -1;
    }
    return tmp;
  };
  protoOf(Belt).gc = function (k) {
    var inductionVariable = 0;
    var last = this.za();
    if (inductionVariable < last)
      do {
        var s = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = this.ab(s);
        if (c >= 0 && this.ua_1[c] === k)
          return true;
      }
       while (inductionVariable < last);
    return false;
  };
  protoOf(Belt).hc = function () {
    var out = new Int32Array(this.cb_1.length + this.gb_1 | 0);
    var k = 0;
    var f = this.ic();
    var inductionVariable = 0;
    var last = this.cb_1.length - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var l = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.lc(l)) {
          var p = this.jc(l);
          if (0 <= p ? p < l : false)
            continue $l$loop;
          var need = p < 0 ? 1 : 2;
          if (f >= need || this.ec().kc(l)) {
            var _unary__edvuaz = k;
            k = _unary__edvuaz + 1 | 0;
            out[_unary__edvuaz] = l;
          }
        }
      }
       while (inductionVariable <= last);
    var inductionVariable_0 = 0;
    var last_0 = this.gb_1;
    if (inductionVariable_0 < last_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.ib_1[i] >= 0 && this.gc(this.jb_1[i])) {
          var _unary__edvuaz_0 = k;
          k = _unary__edvuaz_0 + 1 | 0;
          out[_unary__edvuaz_0] = this.cb_1.length + i | 0;
        }
      }
       while (inductionVariable_0 < last_0);
    return copyOf(out, k);
  };
  protoOf(Belt).mc = function (move, tape) {
    if (move >= this.cb_1.length) {
      var i = move - this.cb_1.length | 0;
      if (i >= this.gb_1 || this.ib_1[i] < 0 || !this.gc(this.jb_1[i]))
        return false;
      var id = this.ib_1[i];
      ride(this, i, id, tape);
      while (this.nc(tape)) {
      }
      return true;
    }
    if (!this.lc(move))
      return false;
    var p = this.jc(move);
    var need = p < 0 ? 1 : 2;
    if (this.ic() < need && !(tape == null) && !this.ec().kc(move))
      return false;
    var tmp;
    if (p < 0) {
      // Inline function 'kotlin.intArrayOf' call
      tmp = new Int32Array([move]);
    } else {
      // Inline function 'kotlin.comparisons.minOf' call
      var tmp_0 = Math.min(move, p);
      // Inline function 'kotlin.comparisons.maxOf' call
      var tmp$ret$2 = Math.max(move, p);
      // Inline function 'kotlin.intArrayOf' call
      tmp = new Int32Array([tmp_0, tmp$ret$2]);
    }
    var indexedObject = tmp;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var l = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var id_0 = this.oc(l);
      var s = ensureNotNull(this.pc(l));
      // Inline function 'kotlin.let' call
      var it = this.qc();
      var i_0 = it < 0 ? 8 : it;
      this.rc(i_0, id_0, s);
      var _array__4zh2yp = this.cb_1;
      _array__4zh2yp[l] = _array__4zh2yp[l] + 1 | 0;
      this.ob_1 = this.ob_1 + 1 | 0;
      if (tape == null)
        null;
      else {
        tape.tb(0, id_0, -1);
      }
      ride(this, i_0, id_0, tape);
      if (i_0 === 8 && this.ib_1[i_0] >= 0)
        return false;
    }
    while (this.nc(tape)) {
    }
    return true;
  };
  protoOf(Belt).n1 = function () {
    var x = this.sc(new Long(-876643772, 20529293));
    var bits = 0;
    var k = 0;
    var indexedObject = this.ua_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var c = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      bits = bits << 1 | (c >= 0 ? 1 : 0);
      k = k + 1 | 0;
      if (k === 30) {
        x = mix(x, bits);
        bits = 0;
        k = 0;
      }
    }
    return mix(x, bits);
  };
  protoOf(Belt).tc = function () {
    if (this.uc())
      return 1000000;
    var r = reach(this);
    var s = imul(this.ic(), 90) + imul(this.nb_1, 3) | 0;
    var inductionVariable = 0;
    var last = this.cb_1.length - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var l = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_elvis_lhs = this.pc(l);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var f = tmp;
        var tmp_0 = s;
        var tmp0 = r[f.vc_1];
        // Inline function 'kotlin.comparisons.minOf' call
        var b = f.wc_1;
        s = tmp_0 + Math.min(tmp0, b) | 0;
      }
       while (inductionVariable <= last);
    var inductionVariable_0 = 0;
    var last_0 = this.gb_1;
    if (inductionVariable_0 < last_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.ib_1[i] >= 0) {
          s = s - this.kb_1[i] | 0;
          var tmp_1 = s;
          var tmp0_0 = r[this.jb_1[i]];
          // Inline function 'kotlin.comparisons.minOf' call
          var b_0 = this.kb_1[i];
          var tmp$ret$1 = Math.min(tmp0_0, b_0);
          s = tmp_1 + imul(tmp$ret$1, 2) | 0;
          var inductionVariable_1 = i + 1 | 0;
          var last_1 = this.gb_1;
          if (inductionVariable_1 < last_1)
            do {
              var j = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              if (this.ib_1[j] >= 0 && this.jb_1[j] === this.jb_1[i])
                s = s + 9 | 0;
            }
             while (inductionVariable_1 < last_1);
        }
      }
       while (inductionVariable_0 < last_0);
    return s;
  };
  function sample$g($p, k, i, c) {
    return $p[imul(2, coerceIn(i, 0, k)) + c | 0];
  }
  function Curve() {
    this.nd_1 = 28;
    this.od_1 = 2.7;
  }
  protoOf(Curve).pd = function (p, n) {
    var k = (p.length / 2 | 0) - 1 | 0;
    var out = new Float32Array(imul(2, n + 1 | 0));
    var inductionVariable = 0;
    if (inductionVariable <= n)
      do {
        var s = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = imul(s, k) / n;
        var i = coerceAtMost(numberToInt(t), k - 1 | 0);
        var f = t - i;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 1)
          do {
            var c = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a = sample$g(p, k, i - 1 | 0, c);
            var b = sample$g(p, k, i, c);
            var d = sample$g(p, k, i + 1 | 0, c);
            var e = sample$g(p, k, i + 2 | 0, c);
            out[imul(2, s) + c | 0] = 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f);
          }
           while (inductionVariable_0 <= 1);
      }
       while (!(s === n));
    return out;
  };
  protoOf(Curve).qd = function (p, n, $super) {
    n = n === VOID ? 28 : n;
    return $super === VOID ? this.pd(p, n) : $super.pd.call(this, p, n);
  };
  protoOf(Curve).rd = function (x, y, q) {
    var m = 1.0E9;
    var inductionVariable = 0;
    var last = (q.length / 2 | 0) - 1 | 0;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var ax = q[imul(2, i)];
        var ay = q[imul(2, i) + 1 | 0];
        var dx = q[imul(2, i) + 2 | 0] - ax;
        var dy = q[imul(2, i) + 3 | 0] - ay;
        var l = dx * dx + dy * dy;
        var t = l === 0.0 ? 0.0 : coerceIn_0(((x - ax) * dx + (y - ay) * dy) / l, 0.0, 1.0);
        var ex = x - ax - dx * t;
        var ey = y - ay - dy * t;
        var tmp0 = m;
        // Inline function 'kotlin.comparisons.minOf' call
        var b = ex * ex + ey * ey;
        m = Math.min(tmp0, b);
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = m;
    return Math.sqrt(x_0);
  };
  var Curve_instance;
  function Curve_getInstance() {
    return Curve_instance;
  }
  function book($this, m) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = $this.wd_1;
    var value = this_0.r1(m);
    var tmp;
    if (value == null) {
      var answer = new Book($this.sd_1(m.df_1 + '.bin'));
      this_0.n3(m, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function index($this, m, n) {
    var t = $this.ef(m);
    var tmp;
    if (n <= t) {
      tmp = n - 1 | 0;
    } else {
      var from = t / 3 | 0;
      tmp = from + (((n - t | 0) - 1 | 0) % (t - from | 0) | 0) | 0;
    }
    return tmp;
  }
  function _get_puzzle__y9y3d9($this) {
    var tmp0_safe_receiver = $this.ye_1;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ff_1;
  }
  function clear($this) {
    choosing($this, false);
    $this.fe_1 = null;
    $this.ge_1 = false;
    $this.ke_1 = Note_NONE_getInstance();
    $this.ne_1 = false;
    $this.te_1 = null;
    $this.qe_1 = 0.0;
    $this.vd_1.dg_1 = -1;
    $this.he_1 = 0;
    $this.ie_1 = 0;
    $this.je_1 = false;
  }
  function build($this, past, cut) {
    cut = cut === VOID ? true : cut;
    var r = book($this, $this.yd_1).dh(index($this, $this.yd_1, $this.zd_1));
    var tmp;
    switch ($this.yd_1.v1_1) {
      case 0:
        tmp = new Unravel(Pack_instance.fh($this.zd_1, r));
        break;
      case 1:
        tmp = new Belt(Pack_instance.fh($this.zd_1, r));
        break;
      case 2:
        tmp = new Knots(Pack_instance.gh($this.zd_1, r));
        break;
      case 3:
        tmp = new Pegs(Pack_instance.hh($this.zd_1, r));
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    var p = tmp;
    $this.ae_1 = ArrayList_init_$Create$();
    $this.ce_1 = false;
    var tape = new Tape();
    var stripes = ArrayList_init_$Create$();
    var tmp1_safe_receiver = p instanceof Pegs ? p : null;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.lh_1;
    var tmp_0;
    if (tmp2_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp2_safe_receiver, 10));
      var _iterator__ex2g4s = tmp2_safe_receiver.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        var tmp$ret$2 = item.length;
        destination.f(tmp$ret$2);
      }
      tmp_0 = destination;
    }
    var tmp3_safe_receiver = tmp_0;
    var low = tmp3_safe_receiver == null ? null : toIntArray(tmp3_safe_receiver);
    var _iterator__ex2g4s_0 = past.g();
    $l$loop_0: while (_iterator__ex2g4s_0.h()) {
      var a = _iterator__ex2g4s_0.i();
      var tmp_1;
      if (a === 'o') {
        tmp_1 = 0;
      } else {
        var tmp4_elvis_lhs = toIntOrNull(drop(a, 1));
        var tmp_2;
        if (tmp4_elvis_lhs == null) {
          break $l$loop_0;
        } else {
          tmp_2 = tmp4_elvis_lhs;
        }
        tmp_1 = tmp_2;
      }
      var v = tmp_1;
      tape.v3();
      var tmp5_subject = charCodeAt(a, 0);
      var tmp_3;
      if (tmp5_subject === _Char___init__impl__6a9atx(97)) {
        tmp_3 = p.mc(v, tape);
      } else if (tmp5_subject === _Char___init__impl__6a9atx(111)) {
        // Inline function 'kotlin.also' call
        var this_0 = p.gd();
        if (this_0)
          $this.ce_1 = true;
        tmp_3 = this_0;
      } else if (tmp5_subject === _Char___init__impl__6a9atx(104)) {
        tmp_3 = p.id(v, tape);
      } else if (tmp5_subject === _Char___init__impl__6a9atx(115)) {
        tmp_3 = p.kd(v);
      } else {
        tmp_3 = false;
      }
      var ok = tmp_3;
      if (!ok)
        break $l$loop_0;
      // Inline function 'kotlin.collections.plusAssign' call
      $this.ae_1.f(a);
      if (!(charCodeAt(a, 0) === _Char___init__impl__6a9atx(97))) {
        $this.be_1 = $this.be_1 + 1 | 0;
      }
      colors($this, p, tape, stripes);
      var tmp_4;
      if (p instanceof Pegs) {
        tmp_4 = !(low == null);
      } else {
        tmp_4 = false;
      }
      if (tmp_4) {
        var inductionVariable = 0;
        var last = low.length - 1 | 0;
        if (inductionVariable <= last)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var tmp0 = low[i];
            // Inline function 'kotlin.comparisons.minOf' call
            var b = p.lh_1.j(i).length;
            low[i] = Math.min(tmp0, b);
          }
           while (inductionVariable <= last);
      }
    }
    var tmp_5;
    if (p instanceof Spools) {
      tmp_5 = new Loom(p, stripes);
    } else {
      if (p instanceof Knots) {
        tmp_5 = new Mess(p, stripes);
      } else {
        tmp_5 = new Stand(p instanceof Pegs ? p : THROW_CCE(), stripes, low);
      }
    }
    var s = tmp_5;
    $this.ye_1 = s;
    $this.xe_1 = ArrayList_init_$Create$_1(stripes);
    $this.vd_1.qh(s, $this.ud_1.ph($this.yd_1, $this.zd_1), cut);
  }
  function colors($this, p, tape, out) {
    var progression = step(until(0, tape.qb_1), 4);
    var inductionVariable = progression.v_1;
    var last = progression.w_1;
    var step_0 = progression.x_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        switch (tape.pb_1[i]) {
          case 2:
            // Inline function 'kotlin.collections.plusAssign' call

            var element = (p instanceof Spools ? p : THROW_CCE()).bb_1.rh(tape.pb_1[i + 1 | 0]).vc_1;
            out.f(element);
            break;
          case 3:
          case 7:
          case 9:
            // Inline function 'kotlin.collections.plusAssign' call

            var element_0 = tape.pb_1[i + 3 | 0];
            out.f(element_0);
            break;
        }
      }
       while (!(i === last));
  }
  function book_0($this) {
    var tmp;
    if ($this.xd_1.equals(Phase_PLAY_getInstance())) {
      var tmp0_safe_receiver = _get_puzzle__y9y3d9($this);
      tmp = (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.uc()) === true;
    } else {
      tmp = false;
    }
    if (tmp) {
      win($this);
    }
  }
  function act($this, i) {
    var tmp0_elvis_lhs = $this.ye_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    $this.af_1.v3();
    if (!s.ff_1.mc(i, $this.af_1)) {
      var n = s.sh(i);
      $this.td_1.th(n.equals(Note_COVERED_getInstance()) ? Cue_COVERED_getInstance() : Cue_REFUSE_getInstance(), 0, 0.0);
      var tmp1_safe_receiver = s instanceof Loom ? s : null;
      var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.ed(i);
      say($this, n, tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs);
      return false;
    }
    colors($this, s.ff_1, $this.af_1, $this.xe_1);
    s.uj($this.af_1);
    var tmp0 = $this.ae_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = 'a' + i;
    tmp0.f(element);
    var tmp3_safe_receiver = $this.te_1;
    if ((tmp3_safe_receiver == null ? null : getOrNull(tmp3_safe_receiver, $this.ue_1)) === i) {
      $this.ue_1 = $this.ue_1 + 1 | 0;
    } else {
      $this.te_1 = null;
    }
    $this.vd_1.dg_1 = -1;
    var tmp_0 = $this;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a = $this.pe_1;
    tmp_0.pe_1 = Math.max(a, 0.5);
    $this.vj();
    $this.wj();
    return true;
  }
  function hooked($this, i) {
    var tmp0_elvis_lhs = $this.ye_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    $this.af_1.v3();
    var tmp1_safe_receiver = s.mf_1;
    if ((tmp1_safe_receiver == null ? null : tmp1_safe_receiver.l1(i)) === false) {
      s.sh(i);
      say($this, Note_PICK_getInstance());
      $this.td_1.th(Cue_REFUSE_getInstance(), 0, 0.0);
      return Unit_instance;
    }
    if (!s.ff_1.id(i, $this.af_1)) {
      say($this, s.sh(i));
      $this.td_1.th(Cue_REFUSE_getInstance(), 0, 0.0);
      return Unit_instance;
    }
    choosing($this, false);
    colors($this, s.ff_1, $this.af_1, $this.xe_1);
    s.uj($this.af_1);
    $this.td_1.th(Cue_HOOK_getInstance(), 0, 0.0);
    used($this, Tool_HOOK_getInstance(), 'h' + i);
  }
  function say($this, n, v) {
    v = v === VOID ? 0 : v;
    if (n.equals(Note_NONE_getInstance()))
      return Unit_instance;
    $this.ke_1 = n;
    $this.le_1 = v;
    $this.me_1 = $this.me_1 + 1 | 0;
    $this.wj();
  }
  function choosing($this, on) {
    var tmp0_elvis_lhs = $this.ye_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var tmp_0 = s;
    var tmp_1;
    if (on && s.ff_1.ld()) {
      // Inline function 'kotlin.collections.ifEmpty' call
      var this_0 = worth($this);
      var tmp_2;
      if (this_0.q()) {
        tmp_2 = null;
      } else {
        tmp_2 = this_0;
      }
      tmp_1 = tmp_2;
    } else {
      tmp_1 = null;
    }
    tmp_0.mf_1 = tmp_1;
    s.lf_1 = on;
  }
  function opens($this) {
    if ($this.ce_1)
      return false;
    var tmp0_elvis_lhs = _get_puzzle__y9y3d9($this);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    var tmp_0;
    if (!p.ld()) {
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.let' call
      var it = p.ec();
      tmp_0 = (it.gd() && !it.ld());
    }
    return tmp_0;
  }
  function wayOut($this) {
    var tmp;
    var tmp_0;
    if (get_tools($this.yd_1).l1(Tool_HOOK_getInstance())) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      tmp_0 = !worth($this).q();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = Tool_HOOK_getInstance();
    } else {
      if ($this.yd_1.equals(Mode_PICTURE_getInstance()) || $this.yd_1.equals(Mode_LOOP_getInstance())) {
        tmp = null;
      } else {
        tmp = Tool_UNDO_getInstance();
      }
    }
    return tmp;
  }
  function worth($this) {
    var tmp0_elvis_lhs = $this.ye_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return emptyList();
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = s.ff_1.md();
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (s.xj(element)) {
        destination.f(element);
      }
    }
    return destination;
  }
  function offer($this, t) {
    $this.fe_1 = t;
    $this.wj();
  }
  function used($this, t, a) {
    $this.ud_1.yj(t, -1);
    // Inline function 'kotlin.collections.plusAssign' call
    $this.ae_1.f(a);
    $this.be_1 = $this.be_1 + 1 | 0;
    $this.te_1 = null;
    $this.vd_1.dg_1 = -1;
    $this.oe_1 = $this.oe_1 + 1 | 0;
    $this.ne_1 = false;
    $this.vj();
    $this.wj();
  }
  function think($this, found) {
    var tmp0_elvis_lhs = $this.ye_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var tmp1_safe_receiver = s instanceof Stand ? s : null;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      if (tmp1_safe_receiver.rk_1 >= 0) {
        tmp1_safe_receiver.el(-1);
      }
    }
    var tmp2_safe_receiver = $this.te_1;
    var known = tmp2_safe_receiver == null ? null : getOrNull(tmp2_safe_receiver, $this.ue_1);
    if (!(known == null)) {
      $this.vd_1.dg_1 = known;
      found();
      $this.wj();
      return Unit_instance;
    }
    var e = $this.oe_1;
    var n = $this.ae_1.k();
    var q = s.ff_1.ec();
    $this.ne_1 = true;
    $this.wj();
    var tmp_0 = Game$think$lambda(q);
    $this.td_1.fl(tmp_0, Game$think$lambda_0(e, $this, n, found));
  }
  function tick($this, dt) {
    var tmp0_elvis_lhs = $this.ye_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var c = s.gf_1;
    var inductionVariable = 0;
    var last = c.ll_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.td_1.th(c.gl_1[i], c.jl_1[i], c.kl_1[i]);
      }
       while (inductionVariable < last);
    c.ll_1 = 0;
    if (!$this.xd_1.equals(Phase_PLAY_getInstance()))
      return Unit_instance;
    $this.pe_1 = $this.pe_1 - dt;
    var p = s.ff_1;
    if (p.uc()) {
      if (s.ml())
        $this.qe_1 = $this.qe_1 + dt;
      if ($this.qe_1 > 0.45) {
        win($this);
      }
      return Unit_instance;
    }
    if (p.ld()) {
      if (s.ml())
        $this.qe_1 = $this.qe_1 + dt;
      if ($this.qe_1 > 0.9 && !s.lf_1 && $this.fe_1 == null && !$this.ge_1) {
        $this.xd_1 = Phase_STUCK_getInstance();
        $this.td_1.th(Cue_STUCK_getInstance(), 0, 0.0);
        $this.wj();
      }
      return Unit_instance;
    }
    $this.qe_1 = 0.0;
    if ($this.pe_1 > 0.0)
      return Unit_instance;
    if ($this.we_1) {
      $this.pe_1 = 0.2;
      var m = p.hc();
      // Inline function 'kotlin.collections.isNotEmpty' call
      // Inline function 'kotlin.collections.isEmpty' call
      if (!(m.length === 0)) {
        act($this, m[$this.re_1.r(m.length)]);
      }
    } else {
      if ($this.se_1) {
        var tmp1_safe_receiver = $this.te_1;
        var w = tmp1_safe_receiver == null ? null : getOrNull(tmp1_safe_receiver, $this.ue_1);
        if (!(w == null)) {
          $this.pe_1 = $this.ve_1;
          var k = $this.ue_1;
          if (act($this, w)) {
            $this.pe_1 = $this.ve_1;
          } else if (k === $this.ue_1)
            $this.te_1 = null;
        } else if (!$this.ne_1) {
          think($this, Game$tick$lambda);
        }
      } else {
        var tmp_0;
        if ($this.zd_1 === 1 && $this.vd_1.dg_1 < 0 && !$this.ne_1 && !s.lf_1 && s.ml()) {
          var tmp2_safe_receiver = s instanceof Stand ? s : null;
          var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.rk_1;
          var tmp_1;
          if (tmp3_safe_receiver == null) {
            tmp_1 = null;
          } else {
            // Inline function 'kotlin.let' call
            tmp_1 = tmp3_safe_receiver < 0;
          }
          tmp_0 = !(tmp_1 === false);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          think($this, Game$tick$lambda_0);
        }
      }
    }
  }
  function win($this) {
    $this.xd_1 = Phase_WON_getInstance();
    $this.he_1 = $this.be_1 === 0 ? 3 : $this.be_1 <= 2 ? 2 : 1;
    var h = $this.nl($this.yd_1, $this.zd_1);
    var tmp = $this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.ie_1 = (new Int32Array([20, 35, 60]))[h] + imul($this.he_1, 2) | 0;
    var _receiver__tnumb7 = $this.ud_1;
    _receiver__tnumb7.pl(_receiver__tnumb7.ol() + $this.ie_1 | 0);
    $this.ud_1.ql($this.yd_1, $this.zd_1, $this.he_1, $this.ef($this.yd_1));
    $this.ud_1.rl($this.yd_1, $this.zd_1, null);
    var tmp0_safe_receiver = $this.ye_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.ud_1.sl(tmp0_safe_receiver.if_1.k() < $this.xe_1.k() ? $this.xe_1 : tmp0_safe_receiver.if_1);
    }
    $this.vd_1.dg_1 = -1;
    $this.vd_1.tl();
    $this.td_1.th(Cue_WIN_getInstance(), 0, $this.he_1);
    $this.wj();
  }
  function Game$tick$ref(p0) {
    return constructCallableReference(function (p0_0) {
      var tmp0 = p0;
      tick(tmp0, p0_0);
      return Unit_instance;
    }, 1, 0, 0, 'tick', [p0]);
  }
  function Game$tool$lambda(this$0) {
    return function () {
      this$0.ud_1.yj(Tool_HINT_getInstance(), -1);
      return Unit_instance;
    };
  }
  function Game$think$lambda($q) {
    return function () {
      var tmp = Solver_instance;
      var tmp_0;
      if ($q instanceof Spools) {
        tmp_0 = 40;
      } else {
        tmp_0 = 64;
      }
      var tmp0_safe_receiver = tmp.ul($q, tmp_0);
      var tmp_1;
      if (tmp0_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.takeIf' call
        var tmp_2;
        // Inline function 'kotlin.collections.isNotEmpty' call
        // Inline function 'kotlin.collections.isEmpty' call
        if (!(tmp0_safe_receiver.length === 0)) {
          tmp_2 = tmp0_safe_receiver;
        } else {
          tmp_2 = null;
        }
        tmp_1 = tmp_2;
      }
      var tmp1_elvis_lhs = tmp_1;
      var tmp_3;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.let' call
        var it = Solver_instance.vl($q, 1);
        var tmp_4;
        if (it < 0) {
          tmp_4 = null;
        } else {
          // Inline function 'kotlin.intArrayOf' call
          tmp_4 = new Int32Array([it]);
        }
        tmp_3 = tmp_4;
      } else {
        tmp_3 = tmp1_elvis_lhs;
      }
      return tmp_3;
    };
  }
  function Game$think$lambda_0($e, this$0, $n, $found) {
    return function (w) {
      var tmp;
      if ($e === this$0.oe_1) {
        this$0.ne_1 = false;
        if (!(w == null) && $n === this$0.ae_1.k() && this$0.xd_1.equals(Phase_PLAY_getInstance())) {
          this$0.te_1 = w;
          this$0.ue_1 = 0;
          this$0.vd_1.dg_1 = w[0];
          $found();
        }
        this$0.wj();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function Game$tick$lambda() {
    return Unit_instance;
  }
  function Game$tick$lambda_0() {
    return Unit_instance;
  }
  function Game(vault, file, gpu, host) {
    this.sd_1 = file;
    this.td_1 = host;
    this.ud_1 = new Save(vault);
    var tmp = this;
    tmp.vd_1 = new Scene(gpu, Game$tick$ref(this));
    this.wd_1 = HashMap_init_$Create$();
    this.xd_1 = Phase_HOME_getInstance();
    this.yd_1 = Mode_PICTURE_getInstance();
    this.zd_1 = 1;
    this.ae_1 = ArrayList_init_$Create$();
    this.be_1 = 0;
    this.ce_1 = false;
    this.de_1 = 0;
    this.ee_1 = 0;
    this.fe_1 = null;
    this.ge_1 = false;
    this.he_1 = 0;
    this.ie_1 = 0;
    this.je_1 = false;
    this.ke_1 = Note_NONE_getInstance();
    this.le_1 = 0;
    this.me_1 = 0;
    this.ne_1 = false;
    this.oe_1 = 0;
    this.pe_1 = 0.0;
    this.qe_1 = 0.0;
    this.re_1 = Random_0(77);
    this.se_1 = false;
    this.te_1 = null;
    this.ue_1 = 0;
    this.ve_1 = 0.5;
    this.we_1 = false;
    this.xe_1 = ArrayList_init_$Create$();
    this.ye_1 = null;
    this.vd_1.xl(this.ud_1.wl('shapes', false));
    this.ze_1 = null;
    this.af_1 = new Tape();
  }
  protoOf(Game).yl = function () {
    this.vd_1.xl(this.ud_1.wl('shapes', false));
    this.vd_1.am(this.xd_1.equals(Phase_HOME_getInstance()) ? this.ud_1.zl(this.yd_1) : this.ud_1.ph(this.yd_1, this.zd_1));
  };
  protoOf(Game).ef = function (m) {
    return book(this, m).bh_1;
  };
  protoOf(Game).nl = function (m, n) {
    return book(this, m).bm(index(this, m, n));
  };
  protoOf(Game).cm = function (m) {
    this.dm();
    this.oe_1 = this.oe_1 + 1 | 0;
    clear(this);
    this.xd_1 = Phase_HOME_getInstance();
    this.yd_1 = m;
    this.ud_1.em(m);
    this.ye_1 = null;
    this.vd_1.gm(this.ud_1.fm(), this.ud_1.zl(m));
    this.wj();
  };
  protoOf(Game).hm = function (m, $super) {
    m = m === VOID ? this.ud_1.im() : m;
    var tmp;
    if ($super === VOID) {
      this.cm(m);
      tmp = Unit_instance;
    } else {
      tmp = $super.cm.call(this, m);
    }
    return tmp;
  };
  protoOf(Game).jm = function (m, n) {
    if (!this.mm(this.ud_1.lm(m, n))) {
      this.km(m, n);
    }
  };
  protoOf(Game).mm = function (board) {
    var tmp;
    if (board == null) {
      return false;
    } else {
      tmp = board;
    }
    var r = tmp;
    var f = split(r, charArrayOf([_Char___init__impl__6a9atx(58)]));
    var tmp0 = get_entries();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.u1_1 === f.j(0)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$0;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var m = tmp_0;
    var tmp2_safe_receiver = getOrNull_1(f, 1);
    var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : toIntOrNull(tmp2_safe_receiver);
    var tmp_1;
    if (tmp3_elvis_lhs == null) {
      return false;
    } else {
      tmp_1 = tmp3_elvis_lhs;
    }
    var tmp_2 = tmp_1;
    // Inline function 'kotlin.collections.getOrElse' call
    var tmp_3;
    if (0 <= 2 ? 2 < f.k() : false) {
      tmp_3 = f.j(2);
    } else {
      tmp_3 = '';
    }
    var tmp$ret$2 = tmp_3;
    this.nm(m, tmp_2, tmp$ret$2);
    var tmp4_safe_receiver = getOrNull_1(f, 3);
    var tmp5_safe_receiver = tmp4_safe_receiver == null ? null : split(tmp4_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(46)]));
    if (tmp5_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp_4 = this;
      var tmp0_elvis_lhs = toIntOrNull(tmp5_safe_receiver.j(0));
      tmp_4.de_1 = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
      var tmp_5 = this;
      var tmp1_safe_receiver = getOrNull_1(tmp5_safe_receiver, 1);
      var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : toIntOrNull(tmp1_safe_receiver);
      tmp_5.ee_1 = tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
      this.be_1 = this.be_1 + this.de_1 | 0;
      this.wj();
    }
    return true;
  };
  protoOf(Game).om = function () {
    var tmp0_safe_receiver = this.ud_1.pm();
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(58)]));
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0 = get_entries();
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (element.u1_1 === tmp1_safe_receiver.j(0)) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }
      var tmp0_safe_receiver_0 = tmp$ret$2;
      var tmp_0;
      if (tmp0_safe_receiver_0 == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        var tmp0_safe_receiver_1 = getOrNull_1(tmp1_safe_receiver, 1);
        var tmp1_safe_receiver_0 = tmp0_safe_receiver_1 == null ? null : toIntOrNull(tmp0_safe_receiver_1);
        var tmp_1;
        if (tmp1_safe_receiver_0 == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_1 = to(tmp0_safe_receiver_0, tmp1_safe_receiver_0);
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(Game).nm = function (m, n, past) {
    this.oe_1 = this.oe_1 + 1 | 0;
    clear(this);
    this.yd_1 = m;
    this.zd_1 = n;
    this.ud_1.em(m);
    this.ud_1.qm(m, n);
    this.xd_1 = Phase_PLAY_getInstance();
    this.be_1 = 0;
    this.de_1 = 0;
    this.ee_1 = 0;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = split(past, charArrayOf([_Char___init__impl__6a9atx(44)]));
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(element) > 0) {
        destination.f(element);
      }
    }
    build(this, destination);
    this.pe_1 = 0.7;
    this.wj();
  };
  protoOf(Game).km = function (m, n, past, $super) {
    past = past === VOID ? '' : past;
    var tmp;
    if ($super === VOID) {
      this.nm(m, n, past);
      tmp = Unit_instance;
    } else {
      tmp = $super.nm.call(this, m, n, past);
    }
    return tmp;
  };
  protoOf(Game).rm = function () {
    book_0(this);
    this.km(this.yd_1, this.zd_1);
  };
  protoOf(Game).vj = function () {
    if (!this.xd_1.equals(Phase_PLAY_getInstance()) && !this.xd_1.equals(Phase_STUCK_getInstance()))
      return Unit_instance;
    this.ud_1.rl(this.yd_1, this.zd_1, this.ae_1.q() ? null : this.yd_1.u1_1 + ':' + this.zd_1 + ':' + joinToString_0(this.ae_1, ',') + ((this.de_1 + this.ee_1 | 0) > 0 ? ':' + this.de_1 + '.' + this.ee_1 : ''));
  };
  protoOf(Game).dm = function () {
    book_0(this);
    this.vj();
  };
  protoOf(Game).sm = function () {
    this.ee_1 = this.ee_1 + 1 | 0;
    this.vj();
  };
  protoOf(Game).tm = function () {
    this.ze_1 = new ValueTimeMark(Monotonic_instance.l7());
  };
  protoOf(Game).um = function (x, y) {
    var tmp0_safe_receiver = this.ze_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = compare(_Duration___get_inWholeMilliseconds__impl__msfiry(tmp0_safe_receiver.z9()), new Long(320, 0)) < 0;
    }
    if (tmp === true)
      return Unit_instance;
    this.ze_1 = null;
    if (!this.xd_1.equals(Phase_PLAY_getInstance()))
      return Unit_instance;
    var tmp1_elvis_lhs = this.ye_1;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var s = tmp_0;
    var i = s.vm(x, y);
    if (i === -2) {
      this.ge_1 = true;
      this.wj();
      return Unit_instance;
    }
    if (i === -1) {
      var tmp2_safe_receiver = s instanceof Stand ? s : null;
      if (tmp2_safe_receiver == null)
        null;
      else {
        tmp2_safe_receiver.el(-1);
      }
      return Unit_instance;
    }
    if (s.lf_1) {
      hooked(this, i);
      return Unit_instance;
    }
    if (!(s instanceof Stand)) {
      act(this, i);
      return Unit_instance;
    }
    var tmp_1 = s.ff_1;
    var g = tmp_1 instanceof Pegs ? tmp_1 : THROW_CCE();
    var c = s.rk_1;
    if (c === i) {
      s.el(-1);
    } else {
      if (c >= 0 && g.xm(c, i) > 0)
        act(this, imul(c, 32) + i | 0);
      else {
        var tmp_2;
        // Inline function 'kotlin.collections.isNotEmpty' call
        // Inline function 'kotlin.collections.isEmpty' call
        if (!(g.lh_1.j(i).length === 0)) {
          tmp_2 = !g.wm(i);
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          s.el(i);
        } else {
          s.sh(i);
          if (c >= 0) {
            this.td_1.th(Cue_REFUSE_getInstance(), 0, 0.0);
          }
        }
      }
    }
  };
  protoOf(Game).ym = function (x, y) {
    var tmp;
    if (this.xd_1.equals(Phase_PLAY_getInstance())) {
      var tmp0_safe_receiver = this.ye_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.vm(x, y);
      tmp = !((tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs) === -1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Game).zm = function () {
    this.fe_1 = null;
    this.ge_1 = false;
    this.wj();
  };
  protoOf(Game).an = function (t) {
    if (!this.xd_1.equals(Phase_PLAY_getInstance()) && !this.xd_1.equals(Phase_STUCK_getInstance()))
      return Unit_instance;
    var tmp0_elvis_lhs = this.ye_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    if (s.lf_1) {
      choosing(this, false);
      this.wj();
      if (t.equals(Tool_HOOK_getInstance()))
        return Unit_instance;
    }
    var tmp_0;
    if (t.equals(Tool_UNDO_getInstance())) {
      var tmp0 = this.ae_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_1;
        if (isInterface(tmp0, Collection)) {
          tmp_1 = tmp0.q();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (!(element === 'o')) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      tmp_0 = tmp$ret$0;
    } else {
      tmp_0 = false;
    }
    if (tmp_0)
      return Unit_instance;
    if (this.ud_1.bn(t) <= 0) {
      offer(this, t);
      return Unit_instance;
    }
    if (this.xd_1.equals(Phase_STUCK_getInstance()) && !t.equals(Tool_HINT_getInstance())) {
      this.xd_1 = Phase_PLAY_getInstance();
      this.qe_1 = 0.0;
    }
    switch (t.v1_1) {
      case 3:
        if (!this.ne_1 && this.vd_1.dg_1 < 0 && !s.ff_1.uc()) {
          think(this, Game$tool$lambda(this));
        }

        break;
      case 0:
        choosing(this, true);
        say(this, Note_PICK_getInstance());
        break;
      case 1:
        var seed = 1 + this.re_1.r(1000000) | 0;
        if (s.ff_1.kd(seed)) {
          s.cn();
          this.td_1.th(Cue_SHUFFLE_getInstance(), 0, 0.0);
          used(this, t, 's' + seed);
        } else {
          say(this, Note_WAIT_getInstance());
        }

        break;
      case 2:
        var tmp0_0 = this.ae_1;
        var tmp$ret$2;
        $l$block_1: {
          // Inline function 'kotlin.collections.indexOfLast' call
          var iterator = tmp0_0.p(tmp0_0.k());
          while (iterator.u2()) {
            if (!(iterator.w2() === 'o')) {
              tmp$ret$2 = iterator.v2();
              break $l$block_1;
            }
          }
          tmp$ret$2 = -1;
        }

        var last = tmp$ret$2;
        // Inline function 'kotlin.collections.filterIndexed' call

        var tmp0_1 = this.ae_1;
        // Inline function 'kotlin.collections.filterIndexedTo' call

        var destination = ArrayList_init_$Create$();
        // Inline function 'kotlin.collections.forEachIndexed' call

        var index = 0;
        var _iterator__ex2g4s_0 = tmp0_1.g();
        while (_iterator__ex2g4s_0.h()) {
          var item = _iterator__ex2g4s_0.i();
          var _unary__edvuaz = index;
          index = _unary__edvuaz + 1 | 0;
          if (!(checkIndexOverflow(_unary__edvuaz) === last)) {
            destination.f(item);
          }
        }

        var past = destination;
        var keep = this.be_1;
        this.oe_1 = this.oe_1 + 1 | 0;
        this.ne_1 = false;
        this.te_1 = null;
        build(this, past, false);
        this.be_1 = keep + 1 | 0;
        this.de_1 = this.de_1 + 1 | 0;
        this.ud_1.yj(t, -1);
        this.td_1.th(Cue_SHUFFLE_getInstance(), 0, 1.0);
        this.vj();
        this.wj();
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  };
  protoOf(Game).dn = function () {
    this.ge_1 = false;
    var tmp0_elvis_lhs = this.ye_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    if (!this.ce_1 && s.ff_1.gd()) {
      this.ce_1 = true;
      s.cn();
      // Inline function 'kotlin.collections.plusAssign' call
      this.ae_1.f('o');
      this.be_1 = this.be_1 + 1 | 0;
      this.te_1 = null;
      this.td_1.th(Cue_UNLOCK_getInstance(), 0, 0.0);
      if (this.xd_1.equals(Phase_STUCK_getInstance())) {
        this.xd_1 = Phase_PLAY_getInstance();
        this.qe_1 = 0.0;
      }
      this.vj();
    }
    this.wj();
  };
  protoOf(Game).en = function () {
    if (this.ud_1.ol() < 150 || this.ce_1)
      return false;
    var _receiver__tnumb7 = this.ud_1;
    _receiver__tnumb7.pl(_receiver__tnumb7.ol() - 150 | 0);
    this.dn();
    return true;
  };
  protoOf(Game).fn = function (t) {
    if (!equals(this.fe_1, t) && !this.xd_1.equals(Phase_STUCK_getInstance()) || this.ud_1.ol() < t.in_1)
      return false;
    var _receiver__tnumb7 = this.ud_1;
    _receiver__tnumb7.pl(_receiver__tnumb7.ol() - t.in_1 | 0);
    this.kn(t);
    return true;
  };
  protoOf(Game).kn = function (t) {
    this.ud_1.yj(t, 1);
    this.fe_1 = null;
    this.wj();
    this.an(t);
  };
  protoOf(Game).ln = function () {
    if (!this.je_1 && this.xd_1.equals(Phase_WON_getInstance())) {
      this.je_1 = true;
      var _receiver__tnumb7 = this.ud_1;
      _receiver__tnumb7.pl(_receiver__tnumb7.ol() + this.ie_1 | 0);
      this.wj();
    }
  };
  protoOf(Game).mn = function (n) {
    var _receiver__tnumb7 = this.ud_1;
    _receiver__tnumb7.pl(_receiver__tnumb7.ol() + n | 0);
    this.wj();
  };
  protoOf(Game).nn = function (m, n, price) {
    if (this.ud_1.on(m, n))
      return true;
    if (n > this.ef(m) || this.ud_1.ol() < price)
      return false;
    var _receiver__tnumb7 = this.ud_1;
    _receiver__tnumb7.pl(_receiver__tnumb7.ol() - price | 0);
    this.ud_1.pn(m, n);
    this.td_1.th(Cue_UNLOCK_getInstance(), 0, 0.0);
    this.wj();
    return true;
  };
  protoOf(Game).qn = function (m, n) {
    var tmp0_elvis_lhs = this.ud_1.rn(m, n, this.ef(m));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    if (this.ud_1.ol() < p.un_1)
      return false;
    var _receiver__tnumb7 = this.ud_1;
    _receiver__tnumb7.pl(_receiver__tnumb7.ol() - p.un_1 | 0);
    this.ud_1.vn(m, p.sn_1, p.tn_1);
    this.td_1.th(Cue_UNLOCK_getInstance(), 0, 0.0);
    this.wj();
    return true;
  };
  protoOf(Game).wj = function () {
    var p = _get_puzzle__y9y3d9(this);
    var tmp = this.xd_1;
    var tmp_0 = this.yd_1;
    var tmp_1 = this.zd_1;
    var tmp_2 = this.xd_1.equals(Phase_HOME_getInstance()) ? 0 : this.nl(this.yd_1, this.zd_1);
    var tmp_3 = this.ud_1.ol();
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_tools(this.yd_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = to(item, this.ud_1.bn(item));
      destination.f(tmp$ret$2);
    }
    var tmp_4 = destination;
    var tmp_5 = p == null ? 0 : numberToInt((1 - p.cd()) * 100);
    var tmp0_safe_receiver = this.ye_1;
    var tmp_6 = (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.lf_1) === true;
    var tmp_7 = this.ne_1;
    var tmp_8 = this.fe_1;
    var tmp_9 = this.ge_1;
    var tmp_10 = !(p == null) && opens(this);
    var tmp0 = this.ae_1;
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_11;
      if (isInterface(tmp0, Collection)) {
        tmp_11 = tmp0.q();
      } else {
        tmp_11 = false;
      }
      if (tmp_11) {
        tmp$ret$3 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tmp0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element = _iterator__ex2g4s_0.i();
        if (!(element === 'o')) {
          tmp$ret$3 = true;
          break $l$block_0;
        }
      }
      tmp$ret$3 = false;
    }
    var tmp_12 = tmp$ret$3;
    var tmp_13 = this.he_1;
    var tmp_14 = this.ie_1;
    var tmp_15 = this.je_1;
    var tmp_16 = this.ke_1;
    var tmp_17 = this.le_1;
    var tmp_18 = this.me_1;
    var tmp_19;
    if (!(this.zd_1 === 1)) {
      tmp_19 = 0;
    } else {
      var tmp_20;
      if (p instanceof Belt) {
        tmp_20 = this.vd_1.dg_1 >= p.cb_1.length;
      } else {
        tmp_20 = false;
      }
      if (tmp_20) {
        tmp_19 = 2;
      } else {
        tmp_19 = 1;
      }
    }
    this.td_1.wn(new Hud(tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, 100, tmp_6, tmp_7, tmp_8, tmp_9, 150, tmp_10, tmp_12, tmp_13, tmp_14, tmp_15, tmp_16, tmp_17, tmp_18, tmp_19, this.xd_1.equals(Phase_STUCK_getInstance()) && !opens(this) ? wayOut(this) : null, this.ee_1));
  };
  function Hud(phase, mode, number, hard, coins, tools, done, total, choosing, thinking, offer, offerSpot, spotPrice, canSpot, canUndo, stars, reward, doubled, note, noteValue, noteId, coach, rescue, rescued) {
    phase = phase === VOID ? Phase_HOME_getInstance() : phase;
    mode = mode === VOID ? Mode_PICTURE_getInstance() : mode;
    number = number === VOID ? 1 : number;
    hard = hard === VOID ? 0 : hard;
    coins = coins === VOID ? 0 : coins;
    tools = tools === VOID ? emptyList() : tools;
    done = done === VOID ? 0 : done;
    total = total === VOID ? 1 : total;
    choosing = choosing === VOID ? false : choosing;
    thinking = thinking === VOID ? false : thinking;
    offer = offer === VOID ? null : offer;
    offerSpot = offerSpot === VOID ? false : offerSpot;
    spotPrice = spotPrice === VOID ? 150 : spotPrice;
    canSpot = canSpot === VOID ? false : canSpot;
    canUndo = canUndo === VOID ? false : canUndo;
    stars = stars === VOID ? 0 : stars;
    reward = reward === VOID ? 0 : reward;
    doubled = doubled === VOID ? false : doubled;
    note = note === VOID ? Note_NONE_getInstance() : note;
    noteValue = noteValue === VOID ? 0 : noteValue;
    noteId = noteId === VOID ? 0 : noteId;
    coach = coach === VOID ? 0 : coach;
    rescue = rescue === VOID ? null : rescue;
    rescued = rescued === VOID ? 0 : rescued;
    this.xn_1 = phase;
    this.yn_1 = mode;
    this.zn_1 = number;
    this.ao_1 = hard;
    this.bo_1 = coins;
    this.co_1 = tools;
    this.do_1 = done;
    this.eo_1 = total;
    this.fo_1 = choosing;
    this.go_1 = thinking;
    this.ho_1 = offer;
    this.io_1 = offerSpot;
    this.jo_1 = spotPrice;
    this.ko_1 = canSpot;
    this.lo_1 = canUndo;
    this.mo_1 = stars;
    this.no_1 = reward;
    this.oo_1 = doubled;
    this.po_1 = note;
    this.qo_1 = noteValue;
    this.ro_1 = noteId;
    this.so_1 = coach;
    this.to_1 = rescue;
    this.uo_1 = rescued;
  }
  protoOf(Hud).toString = function () {
    return 'Hud(phase=' + this.xn_1.toString() + ', mode=' + this.yn_1.toString() + ', number=' + this.zn_1 + ', hard=' + this.ao_1 + ', coins=' + this.bo_1 + ', tools=' + toString_1(this.co_1) + ', done=' + this.do_1 + ', total=' + this.eo_1 + ', choosing=' + this.fo_1 + ', thinking=' + this.go_1 + ', offer=' + toString_0(this.ho_1) + ', offerSpot=' + this.io_1 + ', spotPrice=' + this.jo_1 + ', canSpot=' + this.ko_1 + ', canUndo=' + this.lo_1 + ', stars=' + this.mo_1 + ', reward=' + this.no_1 + ', doubled=' + this.oo_1 + ', note=' + this.po_1.toString() + ', noteValue=' + this.qo_1 + ', noteId=' + this.ro_1 + ', coach=' + this.so_1 + ', rescue=' + toString_0(this.to_1) + ', rescued=' + this.uo_1 + ')';
  };
  protoOf(Hud).hashCode = function () {
    var result = this.xn_1.hashCode();
    result = imul(result, 31) + this.yn_1.hashCode() | 0;
    result = imul(result, 31) + this.zn_1 | 0;
    result = imul(result, 31) + this.ao_1 | 0;
    result = imul(result, 31) + this.bo_1 | 0;
    result = imul(result, 31) + hashCode_0(this.co_1) | 0;
    result = imul(result, 31) + this.do_1 | 0;
    result = imul(result, 31) + this.eo_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.fo_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.go_1) | 0;
    result = imul(result, 31) + (this.ho_1 == null ? 0 : this.ho_1.hashCode()) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.io_1) | 0;
    result = imul(result, 31) + this.jo_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ko_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.lo_1) | 0;
    result = imul(result, 31) + this.mo_1 | 0;
    result = imul(result, 31) + this.no_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.oo_1) | 0;
    result = imul(result, 31) + this.po_1.hashCode() | 0;
    result = imul(result, 31) + this.qo_1 | 0;
    result = imul(result, 31) + this.ro_1 | 0;
    result = imul(result, 31) + this.so_1 | 0;
    result = imul(result, 31) + (this.to_1 == null ? 0 : this.to_1.hashCode()) | 0;
    result = imul(result, 31) + this.uo_1 | 0;
    return result;
  };
  protoOf(Hud).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Hud))
      return false;
    if (!this.xn_1.equals(other.xn_1))
      return false;
    if (!this.yn_1.equals(other.yn_1))
      return false;
    if (!(this.zn_1 === other.zn_1))
      return false;
    if (!(this.ao_1 === other.ao_1))
      return false;
    if (!(this.bo_1 === other.bo_1))
      return false;
    if (!equals(this.co_1, other.co_1))
      return false;
    if (!(this.do_1 === other.do_1))
      return false;
    if (!(this.eo_1 === other.eo_1))
      return false;
    if (!(this.fo_1 === other.fo_1))
      return false;
    if (!(this.go_1 === other.go_1))
      return false;
    if (!equals(this.ho_1, other.ho_1))
      return false;
    if (!(this.io_1 === other.io_1))
      return false;
    if (!(this.jo_1 === other.jo_1))
      return false;
    if (!(this.ko_1 === other.ko_1))
      return false;
    if (!(this.lo_1 === other.lo_1))
      return false;
    if (!(this.mo_1 === other.mo_1))
      return false;
    if (!(this.no_1 === other.no_1))
      return false;
    if (!(this.oo_1 === other.oo_1))
      return false;
    if (!this.po_1.equals(other.po_1))
      return false;
    if (!(this.qo_1 === other.qo_1))
      return false;
    if (!(this.ro_1 === other.ro_1))
      return false;
    if (!(this.so_1 === other.so_1))
      return false;
    if (!equals(this.to_1, other.to_1))
      return false;
    if (!(this.uo_1 === other.uo_1))
      return false;
    return true;
  };
  var static_init_called_0;
  function static_init_0() {
    if (static_init_called_0)
      return Unit_instance;
    static_init_called_0 = true;
    Phase_HOME_instance = new Phase('HOME', 0);
    Phase_PLAY_instance = new Phase('PLAY', 1);
    Phase_WON_instance = new Phase('WON', 2);
    Phase_STUCK_instance = new Phase('STUCK', 3);
  }
  var Phase_HOME_instance;
  var Phase_PLAY_instance;
  var Phase_WON_instance;
  var Phase_STUCK_instance;
  function Phase(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Phase_HOME_getInstance() {
    static_init_0();
    return Phase_HOME_instance;
  }
  function Phase_PLAY_getInstance() {
    static_init_0();
    return Phase_PLAY_instance;
  }
  function Phase_WON_getInstance() {
    static_init_0();
    return Phase_WON_instance;
  }
  function Phase_STUCK_getInstance() {
    static_init_0();
    return Phase_STUCK_instance;
  }
  function drop_0($this, i, b, tape) {
    var _array__4zh2yp = $this.zo_1;
    _array__4zh2yp[b] = _array__4zh2yp[b] + 1 | 0;
    $this.dp_1 = $this.dp_1 + 1 | 0;
    if (tape == null)
      null;
    else {
      tape.rb(6, i, b, $this.zo_1[b]);
    }
    if ($this.zo_1[b] < 3)
      return Unit_instance;
    var k = $this.vo_1.hp_1[$this.yo_1[b]];
    var tmp;
    if ($this.ap_1 < $this.vo_1.hp_1.length) {
      var _unary__edvuaz = $this.ap_1;
      $this.ap_1 = _unary__edvuaz + 1 | 0;
      tmp = _unary__edvuaz;
    } else {
      tmp = -1;
    }
    var n = tmp;
    $this.yo_1[b] = n;
    $this.zo_1[b] = 0;
    if (tape == null)
      null;
    else {
      tape.rb(7, b, n, k);
    }
    if (n < 0)
      return Unit_instance;
    var c = $this.vo_1.hp_1[n];
    var inductionVariable = 0;
    var last = $this.bp_1;
    if (inductionVariable < last)
      do {
        var p = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.yo_1[b] === n && $this.cp_1[p] >= 0 && $this.vo_1.gp_1.j($this.cp_1[p]).kp_1 === c) {
          var s = $this.cp_1[p];
          $this.cp_1[p] = -1;
          drop_0($this, s, b, tape);
        }
      }
       while (inductionVariable < last);
  }
  function Companion_12() {
    this.op_1 = 3;
    this.pp_1 = 4;
  }
  var Companion_instance_12;
  function Companion_getInstance_12() {
    return Companion_instance_12;
  }
  function Knots(tangle) {
    this.vo_1 = tangle;
    this.wo_1 = this.vo_1.gp_1.k();
    var tmp = this;
    var tmp_0;
    if (this.wo_1 === 64) {
      tmp_0 = new Long(-1, -1);
    } else {
      // Inline function 'kotlin.Long.minus' call
      var this_0 = shiftLeft(new Long(1, 0), this.wo_1);
      tmp_0 = subtract(this_0, fromInt(1));
    }
    tmp.xo_1 = tmp_0;
    var tmp_1 = this;
    var tmp_2 = 0;
    var tmp_3 = new Int32Array(4);
    while (tmp_2 < 4) {
      var tmp_4 = tmp_2;
      tmp_3[tmp_4] = tmp_4 < this.vo_1.ip_1 && tmp_4 < this.vo_1.hp_1.length ? tmp_4 : -1;
      tmp_2 = tmp_2 + 1 | 0;
    }
    tmp_1.yo_1 = tmp_3;
    this.zo_1 = new Int32Array(4);
    var tmp_5 = this;
    var tmp0 = this.vo_1.ip_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.vo_1.hp_1.length;
    tmp_5.ap_1 = Math.min(tmp0, b);
    this.bp_1 = this.vo_1.jp_1;
    var tmp_6 = this;
    var tmp_7 = 0;
    var tmp_8 = new Int32Array(10);
    while (tmp_7 < 10) {
      tmp_8[tmp_7] = -1;
      tmp_7 = tmp_7 + 1 | 0;
    }
    tmp_6.cp_1 = tmp_8;
    this.dp_1 = 0;
  }
  protoOf(Knots).ec = function () {
    // Inline function 'kotlin.also' call
    var this_0 = new Knots(this.vo_1);
    this_0.xo_1 = this.xo_1;
    var tmp0 = this.yo_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this_0.yo_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    var tmp0_0 = this.zo_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this_0.zo_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    this_0.ap_1 = this.ap_1;
    this_0.bp_1 = this.bp_1;
    var tmp0_1 = this.cp_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this_0.cp_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
    this_0.dp_1 = this.dp_1;
    return this_0;
  };
  protoOf(Knots).uc = function () {
    return this.dp_1 === this.wo_1;
  };
  protoOf(Knots).cd = function () {
    return 1 - this.dp_1 / this.wo_1;
  };
  protoOf(Knots).dd = function () {
    var k = 0;
    var inductionVariable = 0;
    var last = this.bp_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.cp_1[i] >= 0) {
          k = k + 1 | 0;
        }
      }
       while (inductionVariable < last);
    return k;
  };
  protoOf(Knots).ic = function () {
    return this.bp_1 - this.dd() | 0;
  };
  protoOf(Knots).qp = function (i) {
    return equalsLong(bitwiseAnd(shiftRight(this.xo_1, i), new Long(1, 0)), new Long(1, 0));
  };
  protoOf(Knots).rp = function (i) {
    return this.qp(i) && equalsLong(bitwiseAnd(this.vo_1.gp_1.j(i).mp_1, this.xo_1), new Long(0, 0));
  };
  protoOf(Knots).sp = function (k) {
    var b = -1;
    var inductionVariable = 0;
    var last = this.vo_1.ip_1;
    if (inductionVariable < last)
      do {
        var o = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.yo_1[o] >= 0 && this.vo_1.hp_1[this.yo_1[o]] === k && (b < 0 || this.zo_1[o] > this.zo_1[b]))
          b = o;
      }
       while (inductionVariable < last);
    return b;
  };
  protoOf(Knots).hc = function () {
    var out = new Int32Array(this.wo_1);
    var k = 0;
    var f = this.ic() > 0;
    var inductionVariable = 0;
    var last = this.wo_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.rp(i) && (f || this.sp(this.vo_1.gp_1.j(i).kp_1) >= 0)) {
          var _unary__edvuaz = k;
          k = _unary__edvuaz + 1 | 0;
          out[_unary__edvuaz] = i;
        }
      }
       while (inductionVariable < last);
    return copyOf(out, k);
  };
  protoOf(Knots).mc = function (move, tape) {
    if (!(0 <= move ? move < this.wo_1 : false) || !this.rp(move))
      return false;
    var b = this.sp(this.vo_1.gp_1.j(move).kp_1);
    if (b < 0 && this.ic() === 0)
      return false;
    this.xo_1 = bitwiseAnd(this.xo_1, invert(shiftLeft(new Long(1, 0), move)));
    if (b >= 0) {
      drop_0(this, move, b, tape);
    } else {
      var i = 0;
      while (this.cp_1[i] >= 0) {
        i = i + 1 | 0;
      }
      this.cp_1[i] = move;
      if (tape == null)
        null;
      else {
        tape.tb(5, move, i);
      }
    }
    return true;
  };
  protoOf(Knots).id = function (id, tape) {
    if (!(0 <= id ? id < this.wo_1 : false) || !this.qp(id))
      return false;
    var b = this.sp(this.vo_1.gp_1.j(id).kp_1);
    if (b < 0 && this.ic() === 0)
      return false;
    this.xo_1 = bitwiseAnd(this.xo_1, invert(shiftLeft(new Long(1, 0), id)));
    if (b >= 0) {
      drop_0(this, id, b, tape);
    } else {
      var i = 0;
      while (this.cp_1[i] >= 0) {
        i = i + 1 | 0;
      }
      this.cp_1[i] = id;
      if (tape == null)
        null;
      else {
        tape.tb(5, id, i);
      }
    }
    return true;
  };
  protoOf(Knots).hd = function () {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = until(0, this.wo_1);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0.v_1;
    var last = tmp0.w_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p0 = element;
        if (this.qp(p0)) {
          destination.f(element);
        }
      }
       while (!(element === last));
    return destination;
  };
  protoOf(Knots).gd = function () {
    if (this.bp_1 > this.vo_1.jp_1)
      return false;
    this.bp_1 = this.bp_1 + 1 | 0;
    return true;
  };
  protoOf(Knots).n1 = function () {
    var h = mix(mix(new Long(1939669891, 342167472), convertToInt(this.xo_1)), convertToInt(shiftRightUnsigned(this.xo_1, 32)));
    h = mix(h, this.bp_1);
    var inductionVariable = 0;
    var last = this.vo_1.ip_1;
    if (inductionVariable < last)
      do {
        var o = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        h = mix(h, imul(this.yo_1[o], 4) + this.zo_1[o] | 0);
      }
       while (inductionVariable < last);
    return h;
  };
  protoOf(Knots).tc = function () {
    if (this.uc())
      return 1000000;
    var s = imul(this.ic(), 100) + imul(this.dp_1, 12) | 0;
    var inductionVariable = 0;
    var last = this.vo_1.ip_1;
    if (inductionVariable < last)
      do {
        var o = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        s = s + imul(this.zo_1[o], 12) | 0;
      }
       while (inductionVariable < last);
    var inductionVariable_0 = 0;
    var last_0 = this.wo_1;
    if (inductionVariable_0 < last_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.rp(i))
          s = s + (this.sp(this.vo_1.gp_1.j(i).kp_1) >= 0 ? 16 : 2) | 0;
      }
       while (inductionVariable_0 < last_0);
    return s;
  };
  function Companion_13() {
    this.tp_1 = 100.0;
    this.up_1 = 104.0;
  }
  var Companion_instance_13;
  function Companion_getInstance_13() {
    return Companion_instance_13;
  }
  function Tangle(number, hard, strands, baskets, open, pegs) {
    this.ep_1 = number;
    this.fp_1 = hard;
    this.gp_1 = strands;
    this.hp_1 = baskets;
    this.ip_1 = open;
    this.jp_1 = pegs;
  }
  function Strand(color, points, above, hidden) {
    hidden = hidden === VOID ? false : hidden;
    this.kp_1 = color;
    this.lp_1 = points;
    this.mp_1 = above;
    this.np_1 = hidden;
  }
  function Book(b) {
    this.ah_1 = b;
    var r = new Reader(this.ah_1);
    var m = 0;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        m = m | r.xp() << imul(8, i);
      }
       while (inductionVariable <= 3);
    // Inline function 'kotlin.require' call
    if (!(m === 827544409)) {
      var message = 'not a level file';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    r.xp();
    this.bh_1 = r.yp();
    this.ch_1 = 7 + imul(3, this.bh_1) | 0;
  }
  protoOf(Book).dh = function (i) {
    var r = new Reader(this.ah_1, 7 + imul(3, i) | 0);
    return new Reader(this.ah_1, this.ch_1 + (r.yp() | r.xp() << 16) | 0);
  };
  protoOf(Book).bm = function (i) {
    return this.dh(i).xp();
  };
  function Pack() {
    this.eh_1 = 827544409;
  }
  protoOf(Pack).fh = function (number, r) {
    var hard = r.xp();
    var w = r.xp();
    var h = r.xp();
    var slots = r.xp();
    var c = new Int8Array(imul(w, h));
    var i = 0;
    while (i < c.length) {
      var k = r.xp();
      var v = toByte(r.xp() - 1 | 0);
      var inductionVariable = 0;
      if (inductionVariable < k)
        do {
          var j = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var _unary__edvuaz = i;
          i = _unary__edvuaz + 1 | 0;
          c[_unary__edvuaz] = v;
        }
         while (inductionVariable < k);
    }
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = r.xp();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < size)
      do {
        var index = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'kotlin.collections.List' call
        // Inline function 'kotlin.collections.MutableList' call
        var size_0 = r.xp();
        var list_0 = ArrayList_init_$Create$_0(size_0);
        // Inline function 'kotlin.repeat' call
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < size_0)
          do {
            var index_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var f = r.xp();
            var n = r.xp();
            var two = !((f & 16) === 0);
            var next = two ? r.xp() : -1;
            var more = two ? r.xp() : 0;
            var tmp$ret$9 = new Spool(f & 15, n, next, more, !((f & 32) === 0), !((f & 64) === 0) ? r.xp() : 0, !((f & 128) === 0) ? r.xp() : 0);
            list_0.f(tmp$ret$9);
          }
           while (inductionVariable_1 < size_0);
        list.f(list_0);
      }
       while (inductionVariable_0 < size);
    return new Weave(number, hard, w, h, c, list, slots);
  };
  protoOf(Pack).gh = function (number, r) {
    var hard = r.xp();
    var open = r.xp();
    var pegs = r.xp();
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = r.xp();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var f = r.xp();
        var tmp = 0;
        var tmp_0 = r.xp();
        var tmp_1 = new Float32Array(tmp_0);
        while (tmp < tmp_0) {
          tmp_1[tmp] = r.xp() / 2.0;
          tmp = tmp + 1 | 0;
        }
        var p = tmp_1;
        var tmp$ret$4 = new Strand(f & 15, p, r.zp(), !((f & 32) === 0));
        list.f(tmp$ret$4);
      }
       while (inductionVariable < size);
    var s = list;
    var tmp_2 = 0;
    var tmp_3 = r.xp();
    var tmp_4 = new Int8Array(tmp_3);
    while (tmp_2 < tmp_3) {
      tmp_4[tmp_2] = toByte(r.xp());
      tmp_2 = tmp_2 + 1 | 0;
    }
    return new Tangle(number, hard, s, tmp_4, open, pegs);
  };
  protoOf(Pack).hh = function (number, r) {
    var hard = r.xp();
    var cap = r.xp();
    var hid = r.xp() === 1;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = r.xp();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = 0;
        var tmp_0 = r.xp();
        var tmp_1 = new Int8Array(tmp_0);
        while (tmp < tmp_0) {
          tmp_1[tmp] = toByte(r.xp());
          tmp = tmp + 1 | 0;
        }
        list.f(tmp_1);
      }
       while (inductionVariable < size);
    return new Rack(number, hard, cap, list, hid);
  };
  var Pack_instance;
  function Pack_getInstance() {
    return Pack_instance;
  }
  function Reader(b, at) {
    at = at === VOID ? 0 : at;
    this.vp_1 = b;
    this.wp_1 = at;
  }
  protoOf(Reader).xp = function () {
    var _unary__edvuaz = this.wp_1;
    this.wp_1 = _unary__edvuaz + 1 | 0;
    return this.vp_1[_unary__edvuaz] & 255;
  };
  protoOf(Reader).yp = function () {
    return this.xp() | this.xp() << 8;
  };
  protoOf(Reader).zp = function () {
    var x = new Long(0, 0);
    var inductionVariable = 0;
    if (inductionVariable <= 7)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        x = bitwiseOr(x, shiftLeft(fromInt(this.xp()), imul(8, i)));
      }
       while (inductionVariable <= 7);
    return x;
  };
  function plain1($this, p) {
    return $this.aq(p) === $this.lh_1.j(p).length;
  }
  function runs($this, a) {
    a = a === VOID ? $this.lh_1 : a;
    var k = 0;
    var _iterator__ex2g4s = a.g();
    while (_iterator__ex2g4s.h()) {
      var p = _iterator__ex2g4s.i();
      var inductionVariable = 0;
      var last = p.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (i === 0 || !(p[i] === p[i - 1 | 0])) {
            k = k + 1 | 0;
          }
        }
         while (inductionVariable <= last);
    }
    return k;
  }
  function Pegs(rack) {
    this.ih_1 = rack;
    this.jh_1 = this.ih_1.dq_1;
    this.kh_1 = false;
    var tmp = this;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.ih_1.eq_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      // Inline function 'kotlin.collections.copyOf' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = item.slice();
      destination.f(tmp$ret$2);
    }
    tmp.lh_1 = destination;
    var tmp_0 = this;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s_0 = this.ih_1.eq_1.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      var tmp_1 = sum;
      sum = tmp_1 + element.length | 0;
    }
    tmp_0.mh_1 = sum / this.jh_1 | 0;
    this.nh_1 = coerceAtLeast(runs(this, this.ih_1.eq_1) - this.mh_1 | 0, 1);
  }
  protoOf(Pegs).ec = function () {
    // Inline function 'kotlin.also' call
    var this_0 = new Pegs(this.ih_1);
    var tmp = this_0;
    // Inline function 'kotlin.collections.map' call
    var this_1 = this.lh_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s = this_1.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      // Inline function 'kotlin.collections.copyOf' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$4 = item.slice();
      destination.f(tmp$ret$4);
    }
    tmp.lh_1 = destination;
    this_0.kh_1 = this.kh_1;
    return this_0;
  };
  protoOf(Pegs).gq = function (p) {
    var tmp0_safe_receiver = lastOrNull(this.lh_1.j(p));
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver;
    return tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
  };
  protoOf(Pegs).aq = function (p) {
    var a = this.lh_1.j(p);
    var k = 0;
    while (k < a.length && a[(a.length - 1 | 0) - k | 0] === a[a.length - 1 | 0]) {
      k = k + 1 | 0;
    }
    return k;
  };
  protoOf(Pegs).wm = function (p) {
    return this.lh_1.j(p).length === this.jh_1 && plain1(this, p);
  };
  protoOf(Pegs).uc = function () {
    var tmp0 = get_indices_0(this.lh_1);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var inductionVariable = tmp0.v_1;
      var last = tmp0.w_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          var tmp_0;
          // Inline function 'kotlin.collections.isEmpty' call
          if (this.lh_1.j(it).length === 0) {
            tmp_0 = true;
          } else {
            tmp_0 = this.wm(it);
          }
          if (!tmp_0) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
         while (!(element === last));
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(Pegs).cd = function () {
    return coerceIn_1((runs(this) - this.mh_1 | 0) / this.nh_1, 0.0, 1.0);
  };
  protoOf(Pegs).xm = function (a, b) {
    var tmp;
    var tmp_0;
    if (a === b) {
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.collections.isEmpty' call
      tmp_0 = this.lh_1.j(a).length === 0;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = this.wm(a);
    }
    if (tmp)
      return 0;
    var space = this.jh_1 - this.lh_1.j(b).length | 0;
    var tmp_1;
    if (space === 0) {
      tmp_1 = true;
    } else {
      var tmp_2;
      // Inline function 'kotlin.collections.isNotEmpty' call
      // Inline function 'kotlin.collections.isEmpty' call
      if (!(this.lh_1.j(b).length === 0)) {
        tmp_2 = !(this.gq(a) === this.gq(b));
      } else {
        tmp_2 = false;
      }
      tmp_1 = tmp_2;
    }
    if (tmp_1)
      return 0;
    var tmp_3;
    // Inline function 'kotlin.collections.isEmpty' call
    if (this.lh_1.j(b).length === 0) {
      tmp_3 = plain1(this, a);
    } else {
      tmp_3 = false;
    }
    if (tmp_3)
      return 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = this.aq(a);
    return Math.min(space, b_0);
  };
  protoOf(Pegs).ld = function () {
    var tmp;
    if (!this.uc()) {
      var tmp0 = get_indices_0(this.lh_1);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.q();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var inductionVariable = tmp0.v_1;
        var last = tmp0.w_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a = element;
            var tmp_1;
            var tmp_2;
            // Inline function 'kotlin.collections.isNotEmpty' call
            // Inline function 'kotlin.collections.isEmpty' call
            if (!(this.lh_1.j(a).length === 0)) {
              tmp_2 = !this.wm(a);
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              // Inline function 'kotlin.collections.sumOf' call
              var sum = 0;
              var progression = get_indices_0(this.lh_1);
              var inductionVariable_0 = progression.v_1;
              var last_0 = progression.w_1;
              if (inductionVariable_0 <= last_0)
                do {
                  var element_0 = inductionVariable_0;
                  inductionVariable_0 = inductionVariable_0 + 1 | 0;
                  var tmp_3 = sum;
                  var b = element_0;
                  sum = tmp_3 + (this.xm(a, b) > 0 ? this.jh_1 - this.lh_1.j(b).length | 0 : 0) | 0;
                }
                 while (!(element_0 === last_0));
              tmp_1 = sum >= this.aq(a);
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
          }
           while (!(element === last));
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Pegs).hc = function () {
    var out = new Int32Array(imul(this.lh_1.k(), this.lh_1.k()));
    var k = 0;
    var inductionVariable = 0;
    var last = this.lh_1.k() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var a = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var empty = false;
        var inductionVariable_0 = 0;
        var last_0 = this.lh_1.k() - 1 | 0;
        if (inductionVariable_0 <= last_0)
          $l$loop: do {
            var b = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            // Inline function 'kotlin.collections.isEmpty' call
            if (this.lh_1.j(b).length === 0) {
              if (empty)
                continue $l$loop;
              empty = true;
            }
            var c = this.xm(a, b);
            if (c > 0 && c === this.aq(a)) {
              var _unary__edvuaz = k;
              k = _unary__edvuaz + 1 | 0;
              out[_unary__edvuaz] = imul(a, 32) + b | 0;
            }
          }
           while (inductionVariable_0 <= last_0);
      }
       while (inductionVariable <= last);
    return copyOf(out, k);
  };
  protoOf(Pegs).mc = function (move, tape) {
    var a = move / 32 | 0;
    var b = move % 32 | 0;
    if (!(0 <= a ? a <= (this.lh_1.k() - 1 | 0) : false) || !(0 <= b ? b <= (this.lh_1.k() - 1 | 0) : false))
      return false;
    var k = this.xm(a, b);
    if (k === 0)
      return false;
    this.hq(a, b, k);
    if (tape == null)
      null;
    else {
      tape.rb(8, a, b, k);
    }
    if (this.wm(b)) {
      if (tape == null)
        null;
      else {
        tape.rb(9, b, 0, this.gq(b));
      }
    }
    return true;
  };
  protoOf(Pegs).hq = function (a, b, k) {
    var p = toMutableList(this.lh_1);
    var c = last(this.lh_1.j(a));
    p.s(a, copyOf_1(this.lh_1.j(a), this.lh_1.j(a).length - k | 0));
    var tmp0 = this.lh_1.j(b);
    var tmp = 0;
    var tmp_0 = new Int8Array(k);
    while (tmp < k) {
      tmp_0[tmp] = c;
      tmp = tmp + 1 | 0;
    }
    // Inline function 'kotlin.collections.plus' call
    var tmp$ret$1 = primitiveArrayConcat([tmp0, tmp_0]);
    p.s(b, tmp$ret$1);
    this.lh_1 = p;
  };
  protoOf(Pegs).gd = function () {
    if (this.kh_1)
      return false;
    this.kh_1 = true;
    this.lh_1 = plus_0(this.lh_1, new Int8Array(0));
    return true;
  };
  protoOf(Pegs).n1 = function () {
    var s = new Long(0, 0);
    var _iterator__ex2g4s = this.lh_1.g();
    while (_iterator__ex2g4s.h()) {
      var p = _iterator__ex2g4s.i();
      var h = new Long(1939669891, 342167472);
      var inductionVariable = 0;
      var last = p.length;
      while (inductionVariable < last) {
        var x = p[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        h = mix(h, x + 1 | 0);
      }
      var tmp = s;
      // Inline function 'kotlin.Long.times' call
      var this_0 = h;
      var tmp$ret$0 = multiply(this_0, fromInt(31));
      s = add(tmp, bitwiseXor(tmp$ret$0, shiftRightUnsigned(h, 17)));
    }
    return mix(s, this.lh_1.k());
  };
  protoOf(Pegs).tc = function () {
    if (this.uc())
      return 1000000;
    var s = imul(-runs(this) | 0, 40);
    var inductionVariable = 0;
    var last = this.lh_1.k() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var p = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.isEmpty' call
        if (this.lh_1.j(p).length === 0)
          s = s + 45 | 0;
        else {
          if (this.wm(p))
            s = s + 40 | 0;
          else {
            if (plain1(this, p))
              s = s + 10 | 0;
          }
        }
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < p)
          do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp;
            // Inline function 'kotlin.collections.isNotEmpty' call
            // Inline function 'kotlin.collections.isEmpty' call
            if (!(this.lh_1.j(p).length === 0)) {
              tmp = this.gq(p) === this.gq(q);
            } else {
              tmp = false;
            }
            if (tmp)
              s = s + 6 | 0;
          }
           while (inductionVariable_0 < p);
      }
       while (inductionVariable <= last);
    return s;
  };
  function Rack(number, hard, cap, pegs, hidden) {
    this.bq_1 = number;
    this.cq_1 = hard;
    this.dq_1 = cap;
    this.eq_1 = pegs;
    this.fq_1 = hidden;
  }
  function Puzzle() {
  }
  function Companion_14() {
    this.iq_1 = 0;
    this.jq_1 = 1;
    this.kq_1 = 2;
    this.lq_1 = 3;
    this.mq_1 = 4;
    this.nq_1 = 5;
    this.oq_1 = 6;
    this.pq_1 = 7;
    this.qq_1 = 8;
    this.rq_1 = 9;
  }
  var Companion_instance_14;
  function Companion_getInstance_14() {
    return Companion_instance_14;
  }
  function Tape() {
    this.pb_1 = new Int32Array(256);
    this.qb_1 = 0;
  }
  protoOf(Tape).rb = function (kind, a, b, c) {
    if ((this.qb_1 + 4 | 0) > this.pb_1.length)
      this.pb_1 = copyOf(this.pb_1, imul(this.pb_1.length, 2));
    this.pb_1[this.qb_1] = kind;
    this.pb_1[this.qb_1 + 1 | 0] = a;
    this.pb_1[this.qb_1 + 2 | 0] = b;
    this.pb_1[this.qb_1 + 3 | 0] = c;
    this.qb_1 = this.qb_1 + 4 | 0;
  };
  protoOf(Tape).tb = function (kind, a, b, c, $super) {
    a = a === VOID ? 0 : a;
    b = b === VOID ? 0 : b;
    c = c === VOID ? 0 : c;
    var tmp;
    if ($super === VOID) {
      this.rb(kind, a, b, c);
      tmp = Unit_instance;
    } else {
      tmp = $super.rb.call(this, kind, a, b, c);
    }
    return tmp;
  };
  protoOf(Tape).v3 = function () {
    this.qb_1 = 0;
  };
  function Node(p, up, move, score) {
    this.sq_1 = p;
    this.tq_1 = up;
    this.uq_1 = move;
    this.vq_1 = score;
  }
  function way($this, e) {
    var out = ArrayList_init_$Create$();
    var n = e;
    while (!(n == null) && n.uq_1 >= 0) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = n.uq_1;
      out.f(element);
      n = n.tq_1;
    }
    return toIntArray(reversed(out));
  }
  function sam$kotlin_Comparator$0_0(function_0) {
    this.wq_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).g7 = function (a, b) {
    return this.wq_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.g7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).e2 = function () {
    return this.wq_1;
  };
  protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.e2(), other.e2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
    return hashCode_0(this.e2());
  };
  function Solver$solve$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.vq_1;
    var tmp$ret$2 = a.vq_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function Solver() {
  }
  protoOf(Solver).xq = function (start, width, depth) {
    if (start.uc())
      return new Int32Array(0);
    var row = listOf(new Node(start, null, -1, 0));
    var seen = HashSet_init_$Create$();
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < depth)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var next = ArrayList_init_$Create$();
        var _iterator__ex2g4s = row.g();
        while (_iterator__ex2g4s.h()) {
          var n = _iterator__ex2g4s.i();
          var indexedObject = n.sq_1.hc();
          var inductionVariable_0 = 0;
          var last = indexedObject.length;
          $l$loop: while (inductionVariable_0 < last) {
            var m = indexedObject[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var q = n.sq_1.ec();
            if (!q.kc(m))
              continue $l$loop;
            var e = new Node(q, n, m, q.tc());
            if (q.uc())
              return way(Solver_instance, e);
            if (seen.f(q.n1())) {
              // Inline function 'kotlin.collections.plusAssign' call
              next.f(e);
            }
          }
        }
        if (next.q())
          return null;
        if (next.k() > width) {
          // Inline function 'kotlin.collections.sortByDescending' call
          if (next.k() > 1) {
            // Inline function 'kotlin.comparisons.compareByDescending' call
            var tmp = Solver$solve$lambda;
            var tmp$ret$4 = new sam$kotlin_Comparator$0_0(tmp);
            sortWith_0(next, tmp$ret$4);
          }
        }
        row = next.k() > width ? toList(next.f3(0, width)) : next;
      }
       while (inductionVariable < depth);
    return null;
  };
  protoOf(Solver).ul = function (start, width, depth, $super) {
    width = width === VOID ? 64 : width;
    depth = depth === VOID ? 400 : depth;
    return $super === VOID ? this.xq(start, width, depth) : $super.xq.call(this, start, width, depth);
  };
  protoOf(Solver).vl = function (p, width) {
    var tmp0_safe_receiver = this.ul(p, width);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : firstOrNull(tmp0_safe_receiver);
    var tmp;
    if (tmp1_elvis_lhs == null) {
      var tmp0 = p.hc();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.maxByOrNull' call
        // Inline function 'kotlin.collections.isEmpty' call
        if (tmp0.length === 0) {
          tmp$ret$0 = null;
          break $l$block_0;
        }
        var maxElem = tmp0[0];
        var lastIndex = get_lastIndex_1(tmp0);
        if (lastIndex === 0) {
          tmp$ret$0 = maxElem;
          break $l$block_0;
        }
        var m = maxElem;
        // Inline function 'kotlin.let' call
        var it = p.ec();
        it.kc(m);
        var maxValue = it.tc();
        var inductionVariable = 1;
        if (inductionVariable <= lastIndex)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var e = tmp0[i];
            // Inline function 'kotlin.let' call
            var it_0 = p.ec();
            it_0.kc(e);
            var v = it_0.tc();
            if (compareTo_0(maxValue, v) < 0) {
              maxElem = e;
              maxValue = v;
            }
          }
           while (!(i === lastIndex));
        tmp$ret$0 = maxElem;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  };
  var Solver_instance;
  function Solver_getInstance() {
    return Solver_instance;
  }
  function mix(h, v) {
    var x = multiply(bitwiseXor(h, fromInt(v)), new Long(435, 256));
    return bitwiseXor(x, shiftRightUnsigned(x, 29));
  }
  function get_GIFTS() {
    _init_properties_Save_kt__3e3icd();
    return GIFTS;
  }
  var GIFTS;
  function Gift(coins, tool, count) {
    tool = tool === VOID ? null : tool;
    count = count === VOID ? 0 : count;
    this.yq_1 = coins;
    this.zq_1 = tool;
    this.ar_1 = count;
  }
  var static_init_called_1;
  function static_init_1() {
    if (static_init_called_1)
      return Unit_instance;
    static_init_called_1 = true;
    Tool_HOOK_instance = new Tool('HOOK', 0, 120, 1);
    Tool_SHUFFLE_instance = new Tool('SHUFFLE', 1, 80, 2);
    Tool_UNDO_instance = new Tool('UNDO', 2, 30, 3);
    Tool_HINT_instance = new Tool('HINT', 3, 30, 3);
  }
  var Tool_HOOK_instance;
  var Tool_SHUFFLE_instance;
  var Tool_UNDO_instance;
  var Tool_HINT_instance;
  function valueOf(value) {
    static_init_1();
    switch (value) {
      case 'HOOK':
        return Tool_HOOK_getInstance();
      case 'SHUFFLE':
        return Tool_SHUFFLE_getInstance();
      case 'UNDO':
        return Tool_UNDO_getInstance();
      case 'HINT':
        return Tool_HINT_getInstance();
      default:
        THROW_IAE('No enum constant com.thanhdesign.yarnsortscarf.core.Tool.' + value);
        break;
    }
  }
  function Tool(name, ordinal, price, gift) {
    Enum.call(this, name, ordinal);
    this.in_1 = price;
    this.jn_1 = gift;
  }
  function int($this, k, d) {
    var tmp0_safe_receiver = $this.oh_1.br(k);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toIntOrNull(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  }
  function put($this, k, x) {
    return $this.oh_1.cr(k, x.toString());
  }
  function stay($this, m, n) {
    var x = n > $this.dr(m) ? n : 0;
    if (!(int($this, 'at_' + m.u1_1, 0) === x)) {
      put($this, 'at_' + m.u1_1, x);
    }
  }
  function _get_older__d9iksj($this) {
    var tmp0_safe_receiver = $this.oh_1.br('runs');
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(59)]));
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp1_safe_receiver.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(element) > 0) {
          destination.f(element);
        }
      }
      tmp = destination;
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? emptyList() : tmp2_elvis_lhs;
  }
  function of($this, m, n) {
    return Save$of$lambda(m, n);
  }
  function hand($this, g, times) {
    times = times === VOID ? 1 : times;
    $this.pl($this.ol() + imul(g.yq_1, times) | 0);
    var tmp0_safe_receiver = g.zq_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.yj(tmp0_safe_receiver, imul(g.ar_1, times));
    }
  }
  function missed($this, today) {
    // Inline function 'kotlin.let' call
    var it = int($this, 'str_day', -99);
    return it > (today + 1 | 0) ? 0 : coerceAtLeast((today - it | 0) - 1 | 0, 0);
  }
  function Save$of$lambda($m, $n) {
    return function (it) {
      return startsWith(it, $m.u1_1 + ':' + $n + ':');
    };
  }
  function Save$knit$lambda(it) {
    return toString(Char__plus_impl_qi7pgj(_Char___init__impl__6a9atx(97), it));
  }
  function Save(v) {
    this.oh_1 = v;
  }
  protoOf(Save).pl = function (x) {
    return put(this, 'coins', coerceIn(x, 0, 9999999));
  };
  protoOf(Save).ol = function () {
    return int(this, 'coins', 150);
  };
  protoOf(Save).bn = function (t) {
    return int(this, 'tool_' + t.u1_1, t.jn_1);
  };
  protoOf(Save).yj = function (t, n) {
    return put(this, 'tool_' + t.u1_1, coerceIn(this.bn(t) + n | 0, 0, 999));
  };
  protoOf(Save).dr = function (m) {
    return int(this, 'open_' + m.u1_1, 1);
  };
  protoOf(Save).on = function (m, n) {
    var tmp;
    if (n <= this.dr(m)) {
      tmp = true;
    } else {
      var tmp0_safe_receiver = this.oh_1.br('more_' + m.u1_1);
      var tmp_0 = tmp0_safe_receiver == null ? null : getOrNull_2(tmp0_safe_receiver, n - 1 | 0);
      tmp = equals(tmp_0 == null ? null : new Char(tmp_0), new Char(_Char___init__impl__6a9atx(49)));
    }
    return tmp;
  };
  protoOf(Save).er = function (m) {
    var tmp0_elvis_lhs = this.oh_1.br('more_' + m.u1_1);
    return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
  };
  protoOf(Save).vn = function (m, from, to) {
    if (to < from || to <= this.dr(m))
      return Unit_instance;
    var s = new StringBuilder(this.er(m));
    while (s.a() < to) {
      s.k6(_Char___init__impl__6a9atx(48));
    }
    var t = s.toString();
    this.oh_1.cr('more_' + m.u1_1, substring(t, 0, from - 1 | 0) + repeat('1', (to - from | 0) + 1 | 0) + substring_0(t, to));
  };
  protoOf(Save).pn = function (m, from, to, $super) {
    to = to === VOID ? from : to;
    var tmp;
    if ($super === VOID) {
      this.vn(m, from, to);
      tmp = Unit_instance;
    } else {
      tmp = $super.vn.call(this, m, from, to);
    }
    return tmp;
  };
  protoOf(Save).rn = function (m, n, total) {
    // Inline function 'kotlin.comparisons.minOf' call
    var b = (total - 10 | 0) + 1 | 0;
    var tmp$ret$0 = Math.min(n, b);
    var a = coerceAtLeast(tmp$ret$0, 1);
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = (a + 10 | 0) - 1 | 0;
    var b_0 = Math.min(a_0, total);
    var tmp0 = numberRangeToNumber(a, b_0);
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$2 = 0;
        break $l$block;
      }
      var count = 0;
      var inductionVariable = tmp0.v_1;
      var last = tmp0.w_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (!this.on(m, it)) {
            count = count + 1 | 0;
            checkCountOverflow(count);
          }
        }
         while (!(element === last));
      tmp$ret$2 = count;
    }
    var shut = tmp$ret$2;
    return shut < 3 ? null : new Deal(a, b_0, imul(shut, 50));
  };
  protoOf(Save).fr = function (m) {
    var n = int(this, 'at_' + m.u1_1, 0);
    return n > this.dr(m) && this.on(m, n) ? n : this.dr(m);
  };
  protoOf(Save).qm = function (m, n) {
    if (this.on(m, n) && this.gr(m, n) === 0) {
      stay(this, m, n);
    }
  };
  protoOf(Save).hr = function (m, n) {
    return this.on(m, n + 1 | 0) ? n + 1 | 0 : this.fr(m);
  };
  protoOf(Save).gr = function (m, n) {
    var tmp0_safe_receiver = this.oh_1.br('stars_' + m.u1_1);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : getOrNull_2(tmp0_safe_receiver, n - 1 | 0);
    var tmp;
    var tmp_0 = tmp1_safe_receiver;
    if ((tmp_0 == null ? null : new Char(tmp_0)) == null) {
      tmp = null;
    } else {
      tmp = digitToIntOrNull(tmp1_safe_receiver);
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
  };
  protoOf(Save).ir = function (m) {
    var tmp0_safe_receiver = this.oh_1.br('stars_' + m.u1_1);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.sumOf' call
      var sum = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0_safe_receiver)) {
        var element = charSequenceGet(tmp0_safe_receiver, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_0 = sum;
        var tmp0_elvis_lhs = digitToIntOrNull(element);
        sum = tmp_0 + (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) | 0;
      }
      tmp = sum;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(Save).ql = function (m, n, stars, total) {
    if (!this.on(m, n)) {
      var _unary__edvuaz = this.jr();
      this.kr(_unary__edvuaz + 1 | 0);
      return Unit_instance;
    }
    var first = this.gr(m, n) === 0;
    var tmp0_elvis_lhs = this.oh_1.br('stars_' + m.u1_1);
    var s = new StringBuilder(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs);
    while (s.a() < n) {
      s.k6(_Char___init__impl__6a9atx(48));
    }
    var tmp1_elvis_lhs = digitToIntOrNull(s.b(n - 1 | 0));
    if (stars > (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs)) {
      var t = s.toString();
      this.oh_1.cr('stars_' + m.u1_1, substring(t, 0, n - 1 | 0) + stars + substring_0(t, n));
    } else {
      this.oh_1.cr('stars_' + m.u1_1, s.toString());
    }
    var k = n + 1 | 0;
    while (this.gr(m, k) > 0) {
      k = k + 1 | 0;
    }
    if (n === this.dr(m)) {
      put(this, 'open_' + m.u1_1, k);
    } else if (n > this.dr(m) && n < total) {
      this.pn(m, n + 1 | 0);
    }
    if (first) {
      stay(this, m, this.on(m, k) ? k : 0);
    }
    var _unary__edvuaz_0 = this.jr();
    this.kr(_unary__edvuaz_0 + 1 | 0);
  };
  protoOf(Save).kr = function (x) {
    return put(this, 'wins', x);
  };
  protoOf(Save).jr = function () {
    return int(this, 'wins', 0);
  };
  protoOf(Save).ph = function (m, n) {
    return this.lr() >= 0 ? this.lr() : (((n - 1 | 0) / 10 | 0) + m.v1_1 | 0) % 5 | 0;
  };
  protoOf(Save).zl = function (m, n, $super) {
    n = n === VOID ? this.fr(m) : n;
    return $super === VOID ? this.ph(m, n) : $super.ph.call(this, m, n);
  };
  protoOf(Save).em = function (m) {
    return this.oh_1.cr('last', m.u1_1);
  };
  protoOf(Save).im = function () {
    var tmp0 = get_entries();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.u1_1 === this.oh_1.br('last')) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    return tmp0_elvis_lhs == null ? Mode_PICTURE_getInstance() : tmp0_elvis_lhs;
  };
  protoOf(Save).pm = function () {
    return this.oh_1.br('run');
  };
  protoOf(Save).lm = function (m, n) {
    var tmp0 = plus(listOfNotNull(this.pm()), _get_older__d9iksj(this));
    var tmp2 = of(this, m, n);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (tmp2(element)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  };
  protoOf(Save).rl = function (m, n, board) {
    var now = this.pm();
    var mine = of(this, m, n);
    var rest = ArrayList_init_$Create$();
    if (!(now == null) && !mine(now) && !(board == null)) {
      // Inline function 'kotlin.collections.plusAssign' call
      rest.f(now);
    }
    // Inline function 'kotlin.collections.filterTo' call
    var _iterator__ex2g4s = _get_older__d9iksj(this).g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!mine(element)) {
        rest.f(element);
      }
    }
    // Inline function 'kotlin.text.ifEmpty' call
    var this_0 = joinToString_0(take(rest, 4), ';');
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_0) === 0) {
      tmp = null;
    } else {
      tmp = this_0;
    }
    var text = tmp;
    if (!(text == this.oh_1.br('runs'))) {
      this.oh_1.cr('runs', text);
    }
    if (!(board == null) || (!(now == null) && mine(now))) {
      this.oh_1.cr('run', board);
    }
  };
  protoOf(Save).am = function (x) {
    return put(this, 'scenery', x);
  };
  protoOf(Save).lr = function () {
    return coerceIn(int(this, 'scenery', -1), -1, 4);
  };
  protoOf(Save).fm = function () {
    var tmp0_safe_receiver = this.oh_1.br('rows');
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(46)]));
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp1_safe_receiver.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(element) > 0) {
          destination.f(element);
        }
      }
      tmp = destination;
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? emptyList() : tmp2_elvis_lhs;
  };
  protoOf(Save).sl = function (colors) {
    if (colors.q())
      return Unit_instance;
    var tmp = this.fm();
    var tmp_0 = take(colors, 40);
    this.oh_1.cr('rows', joinToString_0(takeLast(plus_0(tmp, joinToString_0(tmp_0, '', VOID, VOID, VOID, VOID, Save$knit$lambda)), 1200), '.'));
  };
  protoOf(Save).wl = function (k, d) {
    var tmp0_safe_receiver = this.oh_1.br('is_' + k);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = tmp0_safe_receiver === '1';
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  };
  protoOf(Save).mr = function (k, d, x) {
    return this.oh_1.cr('is_' + k, x ? '1' : '0');
  };
  protoOf(Save).nr = function () {
    return (int(this, 'gift_n', 0) % 7 | 0) + 1 | 0;
  };
  protoOf(Save).or = function () {
    return int(this, 'gift_n', 0);
  };
  protoOf(Save).pr = function (today) {
    // Inline function 'kotlin.let' call
    var it = int(this, 'gift_day', -9);
    return it < today || it > (today + 1 | 0);
  };
  protoOf(Save).qr = function (today, times) {
    var n = this.nr();
    put(this, 'gift_day', today);
    put(this, 'gift_n', n);
    // Inline function 'kotlin.also' call
    var this_0 = get_GIFTS().j(n - 1 | 0);
    hand(this, this_0, times);
    return this_0;
  };
  protoOf(Save).rr = function () {
    return int(this, 'str_tickets', 1);
  };
  protoOf(Save).sr = function () {
    return int(this, 'str_best', 0);
  };
  protoOf(Save).tr = function (today) {
    var tmp;
    if (int(this, 'str_n', 0) > 0) {
      // Inline function 'kotlin.let' call
      var it = int(this, 'str_day', -99);
      tmp = it === today || it === (today + 1 | 0);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Save).ur = function (today) {
    var n = int(this, 'str_n', 0);
    return n > 0 && missed(this, today) <= this.rr() ? n : 0;
  };
  protoOf(Save).vr = function (today) {
    if (int(this, 'str_lost_day', -99) === today)
      return int(this, 'str_lost', 0);
    var n = int(this, 'str_n', 0);
    return n >= 2 && this.ur(today) === 0 && missed(this, today) <= (this.rr() + 2 | 0) ? n : 0;
  };
  protoOf(Save).wr = function (today) {
    if (this.tr(today))
      return null;
    var before = this.ur(today);
    var used = before > 0 ? missed(this, today) : 0;
    var lost = before === 0 ? this.vr(today) : 0;
    if (lost > 0) {
      put(this, 'str_lost', lost);
      put(this, 'str_lost_day', today);
    }
    var n = before + 1 | 0;
    var t = this.rr() - used | 0;
    var won = (n % 7 | 0) === 0 && t < 2;
    if (won) {
      t = t + 1 | 0;
    }
    put(this, 'str_n', n);
    put(this, 'str_day', today);
    put(this, 'str_tickets', t);
    if (n > this.sr()) {
      put(this, 'str_best', n);
    }
    var prize = milestone(n);
    if (!(prize == null)) {
      hand(this, prize);
    }
    return new StreakDay(n, used, won, prize);
  };
  protoOf(Save).xr = function (today) {
    var n = this.vr(today);
    if (n === 0)
      return null;
    var done = this.tr(today);
    put(this, 'str_n', n);
    put(this, 'str_day', today - 1 | 0);
    put(this, 'str_lost', 0);
    put(this, 'str_lost_day', -99);
    return done ? this.wr(today) : null;
  };
  var static_init_called_2;
  function static_init_2() {
    if (static_init_called_2)
      return Unit_instance;
    static_init_called_2 = true;
    Mode_PICTURE_instance = new Mode('PICTURE', 0, 'picture');
    Mode_LOOP_instance = new Mode('LOOP', 1, 'loop');
    Mode_TANGLE_instance = new Mode('TANGLE', 2, 'tangle');
    Mode_SORT_instance = new Mode('SORT', 3, 'sort');
  }
  var Mode_PICTURE_instance;
  var Mode_LOOP_instance;
  var Mode_TANGLE_instance;
  var Mode_SORT_instance;
  function values() {
    static_init_2();
    return [Mode_PICTURE_getInstance(), Mode_LOOP_getInstance(), Mode_TANGLE_getInstance(), Mode_SORT_getInstance()];
  }
  function valueOf_0(value) {
    static_init_2();
    switch (value) {
      case 'PICTURE':
        return Mode_PICTURE_getInstance();
      case 'LOOP':
        return Mode_LOOP_getInstance();
      case 'TANGLE':
        return Mode_TANGLE_getInstance();
      case 'SORT':
        return Mode_SORT_getInstance();
      default:
        THROW_IAE('No enum constant com.thanhdesign.yarnsortscarf.core.Mode.' + value);
        break;
    }
  }
  function get_entries() {
    static_init_2();
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var $ENTRIES;
  function Mode(name, ordinal, file) {
    Enum.call(this, name, ordinal);
    this.df_1 = file;
  }
  function StreakDay(days, used, ticket, prize) {
    this.yr_1 = days;
    this.zr_1 = used;
    this.as_1 = ticket;
    this.bs_1 = prize;
  }
  function Deal(from, to, price) {
    this.sn_1 = from;
    this.tn_1 = to;
    this.un_1 = price;
  }
  function nextMilestone(n) {
    _init_properties_Save_kt__3e3icd();
    var k = n + 1 | 0;
    while (milestone(k) == null) {
      k = k + 1 | 0;
    }
    return k;
  }
  function milestone(n) {
    _init_properties_Save_kt__3e3icd();
    return n === 3 ? new Gift(50, Tool_HINT_getInstance(), 2) : n === 7 ? new Gift(100, Tool_HOOK_getInstance(), 1) : n === 14 ? new Gift(150, Tool_SHUFFLE_getInstance(), 2) : n === 30 ? new Gift(300, Tool_HOOK_getInstance(), 3) : n > 30 && (n % 30 | 0) === 0 ? new Gift(300, Tool_HOOK_getInstance(), 2) : null;
  }
  function get_tools(_this__u8e3s4) {
    _init_properties_Save_kt__3e3icd();
    var tmp;
    switch (_this__u8e3s4.v1_1) {
      case 0:
      case 1:
        tmp = listOf_0([Tool_HOOK_getInstance(), Tool_SHUFFLE_getInstance(), Tool_UNDO_getInstance(), Tool_HINT_getInstance()]);
        break;
      case 2:
        tmp = listOf_0([Tool_HOOK_getInstance(), Tool_UNDO_getInstance(), Tool_HINT_getInstance()]);
        break;
      case 3:
        tmp = listOf_0([Tool_UNDO_getInstance(), Tool_HINT_getInstance()]);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function Tool_HOOK_getInstance() {
    static_init_1();
    return Tool_HOOK_instance;
  }
  function Tool_SHUFFLE_getInstance() {
    static_init_1();
    return Tool_SHUFFLE_instance;
  }
  function Tool_UNDO_getInstance() {
    static_init_1();
    return Tool_UNDO_instance;
  }
  function Tool_HINT_getInstance() {
    static_init_1();
    return Tool_HINT_instance;
  }
  function Mode_PICTURE_getInstance() {
    static_init_2();
    return Mode_PICTURE_instance;
  }
  function Mode_LOOP_getInstance() {
    static_init_2();
    return Mode_LOOP_instance;
  }
  function Mode_TANGLE_getInstance() {
    static_init_2();
    return Mode_TANGLE_instance;
  }
  function Mode_SORT_getInstance() {
    static_init_2();
    return Mode_SORT_instance;
  }
  var properties_initialized_Save_kt_xyscdd;
  function _init_properties_Save_kt__3e3icd() {
    if (!properties_initialized_Save_kt_xyscdd) {
      properties_initialized_Save_kt_xyscdd = true;
      GIFTS = listOf_0([new Gift(30), new Gift(20, Tool_HINT_getInstance(), 1), new Gift(50), new Gift(30, Tool_SHUFFLE_getInstance(), 1), new Gift(70), new Gift(40, Tool_UNDO_getInstance(), 2), new Gift(120, Tool_HOOK_getInstance(), 1)]);
    }
  }
  function climb($this, c, from) {
    var r = from;
    while (r < $this.bb_1.yb_1 && $this.rs_1[imul(r, $this.bb_1.xb_1) + c | 0] < 0) {
      r = r + 1 | 0;
    }
    return r;
  }
  function wind($this, tape) {
    var any = true;
    while (any) {
      any = false;
      var busy = 0;
      var inductionVariable = 0;
      var last = $this.gb_1;
      if (inductionVariable < last)
        $l$loop_0: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if ($this.ib_1[i] < 0 || (busy >> $this.jb_1[i] & 1) === 1)
            continue $l$loop_0;
          var c = pick($this, $this.jb_1[i]);
          if (c < 0)
            continue $l$loop_0;
          busy = busy | 1 << $this.jb_1[i];
          any = true;
          var at = imul($this.ss_1[c], $this.qs_1) + c | 0;
          $this.ss_1[c] = climb($this, c, $this.ss_1[c] + 1 | 0);
          $this.nb_1 = $this.nb_1 + 1 | 0;
          var _array__4zh2yp = $this.kb_1;
          _array__4zh2yp[i] = _array__4zh2yp[i] - 1 | 0;
          if (tape == null)
            null;
          else {
            tape.tb(1, $this.ib_1[i], at);
          }
          if ($this.kb_1[i] === 0) {
            if ($this.lb_1[i] >= 0) {
              $this.jb_1[i] = $this.lb_1[i];
              $this.kb_1[i] = $this.mb_1[i];
              $this.lb_1[i] = -1;
              $this.mb_1[i] = 0;
              if (tape == null)
                null;
              else {
                tape.tb(2, $this.ib_1[i], $this.jb_1[i]);
              }
            } else {
              if (tape == null)
                null;
              else {
                tape.rb(3, $this.ib_1[i], i, $this.jb_1[i]);
              }
              $this.sb(i);
            }
          }
        }
         while (inductionVariable < last);
    }
  }
  function pick($this, k) {
    var best = -1;
    var row = 2147483647;
    var inductionVariable = 0;
    var last = $this.qs_1;
    if (inductionVariable < last)
      $l$loop: do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var r = $this.ss_1[c];
        if (r > row || r >= $this.bb_1.yb_1 || !($this.rs_1[imul(r, $this.qs_1) + c | 0] === k))
          continue $l$loop;
        if (r < row || (r & 1) === 1) {
          row = r;
          best = c;
        }
      }
       while (inductionVariable < last);
    return best;
  }
  function Unravel(weave) {
    Spools.call(this, weave);
    this.qs_1 = weave.xb_1;
    this.rs_1 = weave.zb_1;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.qs_1;
    var tmp_2 = new Int32Array(tmp_1);
    while (tmp_0 < tmp_1) {
      var tmp_3 = tmp_0;
      tmp_2[tmp_3] = climb(this, tmp_3, 0);
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.ss_1 = tmp_2;
  }
  protoOf(Unravel).ts = function (c) {
    return this.ss_1[c] < this.bb_1.yb_1 ? this.rs_1[imul(this.ss_1[c], this.qs_1) + c | 0] : -1;
  };
  protoOf(Unravel).dc = function (cell) {
    return this.rs_1[cell] >= 0 && (cell / this.qs_1 | 0) >= this.ss_1[cell % this.qs_1 | 0];
  };
  protoOf(Unravel).gc = function (k) {
    var inductionVariable = 0;
    var last = this.qs_1;
    if (inductionVariable < last)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.ts(c) === k)
          return true;
      }
       while (inductionVariable < last);
    return false;
  };
  protoOf(Unravel).ec = function () {
    // Inline function 'kotlin.also' call
    var this_0 = new Unravel(this.bb_1);
    this_0.fc(this);
    var tmp0 = this.ss_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this_0.ss_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    return this_0;
  };
  protoOf(Unravel).hc = function () {
    var f = this.ic();
    var out = new Int32Array(this.cb_1.length);
    var k = 0;
    if (f > 0) {
      var inductionVariable = 0;
      var last = this.cb_1.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var l = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (this.lc(l)) {
            var p = this.jc(l);
            if (p < 0 || (p > l && f > 1)) {
              var _unary__edvuaz = k;
              k = _unary__edvuaz + 1 | 0;
              out[_unary__edvuaz] = l;
            }
          }
        }
         while (inductionVariable <= last);
    }
    return copyOf(out, k);
  };
  protoOf(Unravel).mc = function (move, tape) {
    if (!this.lc(move))
      return false;
    var p = this.jc(move);
    if (this.ic() < (p < 0 ? 1 : 2))
      return false;
    var tmp;
    if (p < 0) {
      // Inline function 'kotlin.intArrayOf' call
      tmp = new Int32Array([move]);
    } else {
      // Inline function 'kotlin.comparisons.minOf' call
      var tmp_0 = Math.min(move, p);
      // Inline function 'kotlin.comparisons.maxOf' call
      var tmp$ret$2 = Math.max(move, p);
      // Inline function 'kotlin.intArrayOf' call
      tmp = new Int32Array([tmp_0, tmp$ret$2]);
    }
    var indexedObject = tmp;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var l = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var i = this.qc();
      var id = this.oc(l);
      this.rc(i, id, ensureNotNull(this.pc(l)));
      var _array__4zh2yp = this.cb_1;
      _array__4zh2yp[l] = _array__4zh2yp[l] + 1 | 0;
      this.ob_1 = this.ob_1 + 1 | 0;
      if (tape == null)
        null;
      else {
        tape.tb(0, id, i);
      }
    }
    do {
      wind(this, tape);
    }
     while (this.nc(tape));
    return true;
  };
  protoOf(Unravel).n1 = function () {
    var h = this.sc(new Long(1939669891, 342167472));
    var indexedObject = this.ss_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var x = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      h = mix(h, x);
    }
    return h;
  };
  protoOf(Unravel).tc = function () {
    if (this.uc())
      return 1000000;
    var s = imul(this.ic(), 100);
    var inductionVariable = 0;
    var last = this.cb_1.length - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var l = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_elvis_lhs = this.pc(l);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var f = tmp;
        if (this.gc(f.vc_1))
          s = s + 14 | 0;
      }
       while (inductionVariable <= last);
    var inductionVariable_0 = 0;
    var last_0 = this.gb_1;
    if (inductionVariable_0 < last_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.ib_1[i] >= 0) {
          s = s - (this.kb_1[i] / 3 | 0) | 0;
          var inductionVariable_1 = i + 1 | 0;
          var last_1 = this.gb_1;
          if (inductionVariable_1 < last_1)
            do {
              var j = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              if (this.ib_1[j] >= 0 && this.jb_1[j] === this.jb_1[i])
                s = s + 9 | 0;
            }
             while (inductionVariable_1 < last_1);
        }
      }
       while (inductionVariable_0 < last_0);
    return s;
  };
  function Weave(number, hard, w, h, cells, lanes, slots) {
    this.vb_1 = number;
    this.wb_1 = hard;
    this.xb_1 = w;
    this.yb_1 = h;
    this.zb_1 = cells;
    this.ac_1 = lanes;
    this.bc_1 = slots;
    var tmp = this;
    // Inline function 'kotlin.collections.count' call
    var count = 0;
    var indexedObject = this.zb_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (element >= 0) {
        count = count + 1 | 0;
      }
    }
    tmp.cc_1 = count;
  }
  protoOf(Weave).rh = function (id) {
    return this.ac_1.j(id >> 8).j(id & 255);
  };
  function Companion_15() {
    this.us_1 = 9;
  }
  var Companion_instance_15;
  function Companion_getInstance_15() {
    return Companion_instance_15;
  }
  function sam$kotlin_Comparator$0_1(function_0) {
    this.vs_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_1).g7 = function (a, b) {
    return this.vs_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
    return this.g7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).e2 = function () {
    return this.vs_1;
  };
  protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.e2(), other.e2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
    return hashCode_0(this.e2());
  };
  function Spools$shuffle$lambda(this$0) {
    return function (a, b) {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var l = a.t9();
      var i = a.u9();
      var tmp = i - this$0.cb_1[l] | 0;
      var l_0 = b.t9();
      var i_0 = b.u9();
      var tmp$ret$2 = i_0 - this$0.cb_1[l_0] | 0;
      return compareValues(tmp, tmp$ret$2);
    };
  }
  function Spools(weave) {
    this.bb_1 = weave;
    this.cb_1 = new Int32Array(this.bb_1.ac_1.k());
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.bb_1.ac_1.k();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = Array(tmp_1);
    while (tmp_0 < tmp_1) {
      var tmp_3 = tmp_0;
      var tmp_4 = 0;
      var tmp_5 = this.bb_1.ac_1.j(tmp_3).k();
      var tmp_6 = new Int32Array(tmp_5);
      while (tmp_4 < tmp_5) {
        var tmp_7 = tmp_4;
        tmp_6[tmp_7] = tmp_3 << 8 | tmp_7;
        tmp_4 = tmp_4 + 1 | 0;
      }
      tmp_2[tmp_3] = tmp_6;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.db_1 = tmp_2;
    this.eb_1 = new Int32Array(0);
    this.fb_1 = false;
    this.gb_1 = this.bb_1.bc_1;
    this.hb_1 = false;
    var tmp_8 = this;
    var tmp_9 = 0;
    var tmp_10 = new Int32Array(9);
    while (tmp_9 < 9) {
      tmp_10[tmp_9] = -1;
      tmp_9 = tmp_9 + 1 | 0;
    }
    tmp_8.ib_1 = tmp_10;
    this.jb_1 = new Int32Array(9);
    this.kb_1 = new Int32Array(9);
    this.lb_1 = new Int32Array(9);
    this.mb_1 = new Int32Array(9);
    this.nb_1 = 0;
    this.ob_1 = 0;
  }
  protoOf(Spools).fc = function (o) {
    var tmp0 = o.cb_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.cb_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    this.gb_1 = o.gb_1;
    this.hb_1 = o.hb_1;
    var tmp0_0 = o.ib_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this.ib_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = o.jb_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this.jb_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
    var tmp0_2 = o.kb_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_2 = this.kb_1;
    var endIndex_2 = tmp0_2.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = tmp0_2;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_2, destination_2, 0, 0, endIndex_2);
    var tmp0_3 = o.lb_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_3 = this.lb_1;
    var endIndex_3 = tmp0_3.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_3 = tmp0_3;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_3, destination_3, 0, 0, endIndex_3);
    var tmp0_4 = o.mb_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_4 = this.mb_1;
    var endIndex_4 = tmp0_4.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_4 = tmp0_4;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_4, destination_4, 0, 0, endIndex_4);
    this.nb_1 = o.nb_1;
    this.ob_1 = o.ob_1;
    this.db_1 = o.db_1;
    this.eb_1 = o.eb_1;
    this.fb_1 = o.fb_1;
  };
  protoOf(Spools).uc = function () {
    return this.nb_1 === this.bb_1.cc_1;
  };
  protoOf(Spools).cd = function () {
    return 1 - this.nb_1 / this.bb_1.cc_1;
  };
  protoOf(Spools).dd = function () {
    var k = 0;
    var inductionVariable = 0;
    var last = this.gb_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.ib_1[i] >= 0) {
          k = k + 1 | 0;
        }
      }
       while (inductionVariable < last);
    return k;
  };
  protoOf(Spools).ic = function () {
    return this.gb_1 - this.dd() | 0;
  };
  protoOf(Spools).oc = function (lane) {
    return (0 <= lane ? lane <= (this.cb_1.length - 1 | 0) : false) && this.cb_1[lane] < this.db_1[lane].length ? this.db_1[lane][this.cb_1[lane]] : -1;
  };
  protoOf(Spools).pc = function (lane) {
    // Inline function 'kotlin.let' call
    var it = this.oc(lane);
    return it < 0 ? null : this.bb_1.rh(it);
  };
  protoOf(Spools).ed = function (id) {
    return contains(this.eb_1, id) ? 0 : coerceAtLeast(this.bb_1.rh(id).ad_1 - this.ob_1 | 0, 0);
  };
  protoOf(Spools).fd = function (id) {
    return id < 0 || contains(this.eb_1, id) ? 0 : this.bb_1.rh(id).bd_1;
  };
  protoOf(Spools).jc = function (lane) {
    var t = this.fd(this.oc(lane));
    if (t === 0)
      return -1;
    var inductionVariable = 0;
    var last = this.cb_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var l = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(l === lane) && this.fd(this.oc(l)) === t)
          return l;
      }
       while (inductionVariable <= last);
    return -1;
  };
  protoOf(Spools).lc = function (lane) {
    var id = this.oc(lane);
    if (id < 0 || this.ed(id) > 0)
      return false;
    if (this.fd(id) === 0)
      return true;
    var p = this.jc(lane);
    return p >= 0 && this.ed(this.oc(p)) === 0;
  };
  protoOf(Spools).gd = function () {
    if (this.hb_1 || this.gb_1 >= 9)
      return false;
    this.hb_1 = true;
    this.gb_1 = this.gb_1 + 1 | 0;
    return true;
  };
  protoOf(Spools).hd = function () {
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = get_indices(this.db_1);
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0.v_1;
    var last = tmp0.w_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var l = element;
        // Inline function 'kotlin.collections.map' call
        var this_0 = until(this.cb_1[l], this.db_1[l].length);
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
        var inductionVariable_0 = this_0.v_1;
        var last_0 = this_0.w_1;
        if (inductionVariable_0 <= last_0)
          do {
            var item = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var it = item;
            var tmp$ret$5 = this.db_1[l][it];
            destination_0.f(tmp$ret$5);
          }
           while (!(item === last_0));
        var list = destination_0;
        addAll(destination, list);
      }
       while (!(element === last));
    return destination;
  };
  protoOf(Spools).id = function (id, tape) {
    var tmp0 = get_indices(this.db_1);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable = tmp0.v_1;
      var last = tmp0.w_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (contains(this.db_1[it], id)) {
            tmp$ret$0 = element;
            break $l$block;
          }
        }
         while (!(element === last));
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var l = tmp;
    var i = indexOf_0(this.db_1[l], id);
    if (i < this.cb_1[l])
      return false;
    if (this.ic() === 0) {
      if (this.gb_1 >= (this.hb_1 ? 9 : 8))
        return false;
      this.gb_1 = this.gb_1 + 1 | 0;
    }
    var t = this.fd(id);
    var tmp_0 = this;
    // Inline function 'kotlin.collections.plus' call
    var tmp0_0 = this.eb_1;
    // Inline function 'kotlin.intArrayOf' call
    // Inline function 'kotlin.collections.plus' call
    var elements = new Int32Array([id]);
    tmp_0.eb_1 = primitiveArrayConcat([tmp0_0, elements]);
    if (t > 0) {
      var indexedObject = this.db_1;
      var inductionVariable_0 = 0;
      var last_0 = indexedObject.length;
      while (inductionVariable_0 < last_0) {
        var r = indexedObject[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = 0;
        var last_1 = r.length;
        while (inductionVariable_1 < last_1) {
          var x = r[inductionVariable_1];
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (!(x === id) && this.bb_1.rh(x).bd_1 === t) {
            var tmp_1 = this;
            // Inline function 'kotlin.collections.plus' call
            var tmp0_1 = this.eb_1;
            // Inline function 'kotlin.intArrayOf' call
            // Inline function 'kotlin.collections.plus' call
            var elements_0 = new Int32Array([x]);
            tmp_1.eb_1 = primitiveArrayConcat([tmp0_1, elements_0]);
          }
        }
      }
    }
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var r_0 = this.db_1[l].slice();
    var inductionVariable_2 = i;
    var last_2 = this.cb_1[l] + 1 | 0;
    if (last_2 <= inductionVariable_2)
      do {
        var k = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + -1 | 0;
        r_0[k] = r_0[k - 1 | 0];
      }
       while (!(k === last_2));
    r_0[this.cb_1[l]] = id;
    var tmp_2 = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.also' call
    var this_0 = this.db_1.slice();
    this_0[l] = r_0;
    tmp_2.db_1 = this_0;
    this.fb_1 = true;
    return this.mc(l, tape);
  };
  protoOf(Spools).kd = function (seed) {
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = get_indices(this.db_1);
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0.v_1;
    var last = tmp0.w_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var l = element;
        // Inline function 'kotlin.collections.map' call
        var this_0 = until(this.cb_1[l], this.db_1[l].length);
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
        var inductionVariable_0 = this_0.v_1;
        var last_0 = this_0.w_1;
        if (inductionVariable_0 <= last_0)
          do {
            var item = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var it = item;
            var tmp$ret$5 = to(l, it);
            destination_0.f(tmp$ret$5);
          }
           while (!(item === last_0));
        var list = destination_0;
        addAll(destination, list);
      }
       while (!(element === last));
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_1 = ArrayList_init_$Create$();
    var _iterator__ex2g4s = destination.g();
    while (_iterator__ex2g4s.h()) {
      var element_0 = _iterator__ex2g4s.i();
      var l_0 = element_0.t9();
      var i = element_0.u9();
      // Inline function 'kotlin.let' call
      var it_0 = this.bb_1.rh(this.db_1[l_0][i]);
      if (it_0.ad_1 === 0 && it_0.bd_1 === 0) {
        destination_1.f(element_0);
      }
    }
    var spots = destination_1;
    if (spots.k() < 2)
      return false;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(spots, 10));
    var _iterator__ex2g4s_0 = spots.g();
    while (_iterator__ex2g4s_0.h()) {
      var item_0 = _iterator__ex2g4s_0.i();
      var l_1 = item_0.t9();
      var i_0 = item_0.u9();
      var tmp$ret$13 = this.db_1[l_1][i_0];
      destination_2.f(tmp$ret$13);
    }
    var ids = toMutableList(shuffled(destination_2, Random_0(seed)));
    var tmp = 0;
    var tmp_0 = this.db_1.length;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      // Inline function 'kotlin.collections.copyOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp_1[tmp_2] = this.db_1[tmp_2].slice();
      tmp = tmp + 1 | 0;
    }
    var r = tmp_1;
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_3 = Spools$shuffle$lambda(this);
    var tmp$ret$19 = new sam$kotlin_Comparator$0_1(tmp_3);
    var _iterator__ex2g4s_1 = sortedWith(spots, tmp$ret$19).g();
    while (_iterator__ex2g4s_1.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_1.i();
      var l_2 = _destruct__k2r9zo.t9();
      var i_1 = _destruct__k2r9zo.u9();
      var tmp_4;
      if (i_1 === this.cb_1[l_2]) {
        var tmp$ret$20;
        $l$block: {
          // Inline function 'kotlin.collections.indexOfFirst' call
          var index = 0;
          var _iterator__ex2g4s_2 = ids.g();
          while (_iterator__ex2g4s_2.h()) {
            var item_1 = _iterator__ex2g4s_2.i();
            if (this.gc(this.bb_1.rh(item_1).vc_1)) {
              tmp$ret$20 = index;
              break $l$block;
            }
            index = index + 1 | 0;
          }
          tmp$ret$20 = -1;
        }
        tmp_4 = coerceAtLeast(tmp$ret$20, 0);
      } else {
        tmp_4 = 0;
      }
      var k = tmp_4;
      r[l_2][i_1] = ids.o2(k);
    }
    this.db_1 = r;
    this.fb_1 = true;
    return true;
  };
  protoOf(Spools).qc = function () {
    var inductionVariable = 0;
    var last = this.gb_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.ib_1[i] < 0)
          return i;
      }
       while (inductionVariable < last);
    return -1;
  };
  protoOf(Spools).rc = function (i, id, s) {
    this.ib_1[i] = id;
    this.jb_1[i] = s.vc_1;
    this.kb_1[i] = s.wc_1;
    this.lb_1[i] = s.xc_1;
    this.mb_1[i] = s.yc_1;
  };
  protoOf(Spools).sb = function (i) {
    this.ib_1[i] = -1;
    this.kb_1[i] = 0;
    this.lb_1[i] = -1;
    this.mb_1[i] = 0;
  };
  protoOf(Spools).nc = function (tape) {
    var inductionVariable = 0;
    var last = this.gb_1;
    if (inductionVariable < last)
      do {
        var a = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.ib_1[a] >= 0 && this.lb_1[a] < 0) {
          var b = -1;
          var inductionVariable_0 = a + 1 | 0;
          var last_0 = this.gb_1;
          if (inductionVariable_0 < last_0)
            $l$loop: do {
              var c = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (this.ib_1[c] >= 0 && this.lb_1[c] < 0 && this.jb_1[c] === this.jb_1[a]) {
                if (b < 0) {
                  b = c;
                  continue $l$loop;
                }
                if (tape == null)
                  null;
                else {
                  tape.rb(4, this.ib_1[a], this.ib_1[b], this.ib_1[c]);
                }
                var _array__4zh2yp = this.kb_1;
                _array__4zh2yp[a] = _array__4zh2yp[a] + (this.kb_1[b] + this.kb_1[c] | 0) | 0;
                this.sb(b);
                this.sb(c);
                return true;
              }
            }
             while (inductionVariable_0 < last_0);
        }
      }
       while (inductionVariable < last);
    return false;
  };
  protoOf(Spools).sc = function (h0) {
    var h = mix(h0, imul(this.gb_1, 2) + (this.hb_1 ? 1 : 0) | 0);
    var indexedObject = this.cb_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var x = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      h = mix(h, x);
    }
    var inductionVariable_0 = 0;
    var last_0 = this.gb_1;
    if (inductionVariable_0 < last_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        h = this.ib_1[i] < 0 ? mix(h, 7) : mix(mix(mix(mix(h, this.jb_1[i] + 11 | 0), this.kb_1[i]), this.lb_1[i] + 3 | 0), this.mb_1[i]);
      }
       while (inductionVariable_0 < last_0);
    if (this.fb_1) {
      var inductionVariable_1 = 0;
      var last_1 = this.cb_1.length - 1 | 0;
      if (inductionVariable_1 <= last_1)
        do {
          var l = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var inductionVariable_2 = this.cb_1[l];
          var last_2 = this.db_1[l].length;
          if (inductionVariable_2 < last_2)
            do {
              var i_0 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              h = mix(h, this.db_1[l][i_0] + 5 | 0);
            }
             while (inductionVariable_2 < last_2);
        }
         while (inductionVariable_1 <= last_1);
    }
    return h;
  };
  function Spool(color, n, next, more, hidden, ice, tie) {
    next = next === VOID ? -1 : next;
    more = more === VOID ? 0 : more;
    hidden = hidden === VOID ? false : hidden;
    ice = ice === VOID ? 0 : ice;
    tie = tie === VOID ? 0 : tie;
    this.vc_1 = color;
    this.wc_1 = n;
    this.xc_1 = next;
    this.yc_1 = more;
    this.zc_1 = hidden;
    this.ad_1 = ice;
    this.bd_1 = tie;
  }
  protoOf(Spool).k = function () {
    return this.wc_1 + this.yc_1 | 0;
  };
  function Glyphs() {
    Glyphs_instance = this;
    this.ws_1 = 10;
    this.xs_1 = 100.0;
    this.ys_1 = 1024.0;
    this.zs_1 = 512.0;
    this.at_1 = 74.0;
    this.bt_1 = '0123456789+\xD7?!/';
    this.ct_1 = 15;
    this.dt_1 = 27;
    this.et_1 = 28;
    this.ft_1 = 29;
    this.gt_1 = 30;
    var tmp = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp.ht_1 = new Float32Array([0.601, 0.601, 0.601, 0.601, 0.601, 0.601, 0.601, 0.601, 0.601, 0.601, 0.601, 0.601, 0.483, 0.277, 0.361, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86, 0.86]);
  }
  var Glyphs_instance;
  function Glyphs_getInstance() {
    if (Glyphs_instance == null)
      new Glyphs();
    return Glyphs_instance;
  }
  function get_PALETTE() {
    _init_properties_Paint_kt__9b09nw();
    return PALETTE;
  }
  var PALETTE;
  function second($this, kind, x, y, hw, hh, angle, p, q, rgb, light, alpha, other, v) {
    return $this.rt(kind, x, y, hw, hh, angle, p, q, rgb, light, alpha, (other >> 16 & 255) / 255.0, (other >> 8 & 255) / 255.0, (other & 255) / 255.0, v);
  }
  function Companion_16() {
    this.st_1 = '#version 300 es\nprecision highp float;\nlayout(location=0) in vec2 c; layout(location=4) in vec4 a; layout(location=5) in vec4 b; layout(location=6) in vec4 d; layout(location=7) in vec4 e;\nuniform vec4 view; out vec2 p; out vec2 turn; flat out vec2 h; flat out vec3 k; flat out vec4 col; flat out vec4 x;\nvoid main() { vec2 w = a.zw + 1.; p = c * w; float s = sin(b.x), o = cos(b.x); vec2 q = a.xy + vec2(p.x * o - p.y * s, p.x * s + p.y * o); gl_Position = vec4(q.x * view.x - 1., 1. - q.y * view.y, 0., 1.); h = a.zw; k = b.yzw; col = d; x = e; turn = vec2(s, o); }';
    this.tt_1 = '#version 300 es\nprecision highp float;\nin vec2 p; in vec2 turn; flat in vec2 h; flat in vec3 k; flat in vec4 col; flat in vec4 x; out vec4 o; uniform sampler2D glyphs; uniform sampler2D back; uniform sampler2D wool;\n// Light on yarn of a color: dark hollows are deeper in color, bright fibres paler. l is already multiplied by the cover g.\nvec3 wool3(vec3 c, float l, float g) { float k = l * 1.72 / max(g, .001); return (c * k * mix(c * .4 + .6, vec3(1.), smoothstep(.3, 1.05, k)) + .15 * max(k - 1., 0.) + .015 * k) * g; }\n// A straight piece of the same yarn: v from 0 to 1 across it, u along it in the same measure, px how many pixels it is thick.\nvec3 yarn(vec3 c, float u, float v, float px) { vec4 t = textureLod(wool, vec2(fract(u * .0603), .8333 + (.5 + (v - .5) * .84) * .1667), max(0., log2(54. / px))); return wool3(c, t.r, t.g) + c * .3 * (1. - t.g); }\nfloat box(vec2 q, vec2 b, float r) { r = min(r, min(b.x, b.y)); vec2 d = abs(q) - b + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }\nfloat cover(float d) { return clamp(.5 - d, 0., 1.); }\nfloat grain(vec2 q) { return fract(sin(dot(floor(q), vec2(12.9898, 78.233))) * 43758.5453); }\nvoid main() {\n  float a = 1.; vec3 c = col.rgb; vec2 n = p / h; int kind = int(k.x + .5);\n  if (kind == 2) {\n    // One stitch of plain knitting, or with k.y the dark behind it. No stitch ever shows the color of another one.\n    vec4 t = texture(wool, x.xy + (n * .5 + .5) * vec2(.25, .75)); if (max(abs(n.x), abs(n.y)) > 1.) discard; if (k.y > .5) { a = .85 * t.b * t.b; c *= .26; }\n    else { a = max(t.g, .42 * t.b); c = 1.08 * wool3(c, t.r, t.g) / max(a, .001) + col.rgb * .2 * (a - t.g) / max(a, .001); }\n  } else if (kind == 3) {\n    float d = box(p, h, k.y); a = cover(d); float share = fract(x.w * .5) * 2., go = floor(x.w * .5) / 64.;\n    if (share > .001 && (h.y - p.y) < share * 2. * h.y) c = x.rgb;\n    float t = (p.y + p.x * .2) / k.z + go; float side = n.x * .96; float lamp = sqrt(max(0., 1. - side * side));\n    c = yarn(c, (p.x - p.y * .2) / k.z + floor(t) * 3.7, fract(t), k.z) * .95 * (.5 + .6 * lamp - .1 * n.x); c += .08 * smoothstep(.55, 0., length(n - vec2(-.38, -.42)));\n  } else if (kind == 4) {\n    vec2 q = vec2(max(abs(p.x) - (h.x - h.y), 0.) * sign(p.x), p.y); float r = length(q); a = cover(r - h.y);\n    if (k.z < .5) { vec2 f = q / h.y; vec2 w = vec2(f.x * turn.y - f.y * turn.x, f.x * turn.x + f.y * turn.y); float z = sqrt(max(0., 1. - dot(f, f)));\n      float lamp = max(dot(vec3(w, z), vec3(-.36, -.52, .78)), 0.); c = yarn(c, (p.x + k.y) / (h.y * 2.), f.y * .5 + .5, h.y * 2.) * (.6 + .5 * lamp) + .07 * pow(lamp, 9.); }\n  } else if (kind == 0) {\n    float d = box(p, h, k.y); a = cover(d); c *= 1. - x.w * n.y; if (k.z > 0.) c = mix(c, x.rgb, cover(-(d + k.z)));\n  } else if (kind == 1) { float d = box(p, h - k.z, k.y - k.z); a = 1. - smoothstep(-k.z, k.z, d); a *= a;\n  } else if (kind == 5) {\n    float d = box(p, h, k.y); a = cover(d); bool lie = h.x > h.y; float u = lie ? p.x : p.y, v = lie ? p.y : p.x, hv = lie ? h.y : h.x; float s = v / hv;\n    float g = sin(v * .55 + sin(u * .035) * 2.4 + sin(u * .011 + 2.) * 3.) * .5 + .5; c *= (.8 + .3 * sqrt(max(0., 1. - s * s * .9)) - .12 * s) * (.93 + .1 * g); c += .1 * smoothstep(.35, .0, abs(s + .45));\n  } else if (kind == 6) { vec4 t = texture(glyphs, x.xy + (n * .5 + .5) * x.zw); if (max(abs(n.x), abs(n.y)) > 1.) discard; float e = t.g * k.z; a = max(t.r, e); c = mix(vec3(.16, .11, .26), c, a > 0. ? t.r / max(a, .001) : 0.);\n  } else if (kind == 7) { c = texture(back, x.xy + (n * .5 + .5) * x.zw).rgb * col.rgb;\n  } else if (kind == 8) { float d = box(p, h - k.z, k.y - k.z); a = exp(-abs(d) * abs(d) / (k.z * k.z * .16));\n  } else if (kind == 9) {\n    float d = box(p, h, k.y); a = cover(d); float e = smoothstep(-h.x * .3, 0., d); float s = fract((p.x + p.y * .6) / h.x * .9 + .2); float w = smoothstep(.0, .05, s) * smoothstep(.34, .3, s) * .5 + smoothstep(.42, .45, s) * smoothstep(.53, .5, s) * .4;\n    c = mix(c, vec3(1.), max(e * .75, w)); a *= .5 + .4 * e + .3 * w;\n  } else if (kind == 10) {\n    float d = box(p, h, k.y); a = cover(d); vec2 q = p / vec2(k.z * 1.7, k.z); float row = floor(q.y); float u = fract(q.x + mod(row, 2.) * .5) * 2. - 1.; float v = fract(q.y) * 2. - 1.;\n    c *= (.62 + .5 * sqrt(max(0., 1. - u * u * .85)) * sqrt(max(0., 1. - v * v * .7))) * (1.04 - .16 * n.y - .12 * abs(n.x) * abs(n.x));\n  } else if (kind == 11) { vec2 q = abs(n); float r = pow(q.x, .55) + pow(q.y, .55); a = smoothstep(1., .55, r); c = mix(c, vec3(1.), smoothstep(.8, .3, r));\n  } else {\n    float d = box(p, h, k.y); a = cover(d); vec2 q = p / k.z; float g = grain(q * 9.) * .5 + grain(q * 3.7 + 9.) * .5; c *= .97 + .05 * g - .05 * n.y; c = mix(c, c * 1.12, cover(-(d + 2.5)) * .6);\n    float stitch = abs(d + k.z * .55); float dash = step(.42, fract((abs(p.x) > h.x - k.y ? p.y : p.x) / (k.z * .7))); c = mix(c, c * .78, smoothstep(1.6, .6, stitch) * dash);\n  }\n  a *= col.a; if (a <= .002) discard; o = vec4(clamp(c, 0., 1.) * a, a);\n}';
  }
  var Companion_instance_16;
  function Companion_getInstance_16() {
    return Companion_instance_16;
  }
  function Paint(gpu) {
    this.it_1 = gpu;
    this.jt_1 = this.it_1.ut('#version 300 es\nprecision highp float;\nlayout(location=0) in vec2 c; layout(location=4) in vec4 a; layout(location=5) in vec4 b; layout(location=6) in vec4 d; layout(location=7) in vec4 e;\nuniform vec4 view; out vec2 p; out vec2 turn; flat out vec2 h; flat out vec3 k; flat out vec4 col; flat out vec4 x;\nvoid main() { vec2 w = a.zw + 1.; p = c * w; float s = sin(b.x), o = cos(b.x); vec2 q = a.xy + vec2(p.x * o - p.y * s, p.x * s + p.y * o); gl_Position = vec4(q.x * view.x - 1., 1. - q.y * view.y, 0., 1.); h = a.zw; k = b.yzw; col = d; x = e; turn = vec2(s, o); }', '#version 300 es\nprecision highp float;\nin vec2 p; in vec2 turn; flat in vec2 h; flat in vec3 k; flat in vec4 col; flat in vec4 x; out vec4 o; uniform sampler2D glyphs; uniform sampler2D back; uniform sampler2D wool;\n// Light on yarn of a color: dark hollows are deeper in color, bright fibres paler. l is already multiplied by the cover g.\nvec3 wool3(vec3 c, float l, float g) { float k = l * 1.72 / max(g, .001); return (c * k * mix(c * .4 + .6, vec3(1.), smoothstep(.3, 1.05, k)) + .15 * max(k - 1., 0.) + .015 * k) * g; }\n// A straight piece of the same yarn: v from 0 to 1 across it, u along it in the same measure, px how many pixels it is thick.\nvec3 yarn(vec3 c, float u, float v, float px) { vec4 t = textureLod(wool, vec2(fract(u * .0603), .8333 + (.5 + (v - .5) * .84) * .1667), max(0., log2(54. / px))); return wool3(c, t.r, t.g) + c * .3 * (1. - t.g); }\nfloat box(vec2 q, vec2 b, float r) { r = min(r, min(b.x, b.y)); vec2 d = abs(q) - b + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }\nfloat cover(float d) { return clamp(.5 - d, 0., 1.); }\nfloat grain(vec2 q) { return fract(sin(dot(floor(q), vec2(12.9898, 78.233))) * 43758.5453); }\nvoid main() {\n  float a = 1.; vec3 c = col.rgb; vec2 n = p / h; int kind = int(k.x + .5);\n  if (kind == 2) {\n    // One stitch of plain knitting, or with k.y the dark behind it. No stitch ever shows the color of another one.\n    vec4 t = texture(wool, x.xy + (n * .5 + .5) * vec2(.25, .75)); if (max(abs(n.x), abs(n.y)) > 1.) discard; if (k.y > .5) { a = .85 * t.b * t.b; c *= .26; }\n    else { a = max(t.g, .42 * t.b); c = 1.08 * wool3(c, t.r, t.g) / max(a, .001) + col.rgb * .2 * (a - t.g) / max(a, .001); }\n  } else if (kind == 3) {\n    float d = box(p, h, k.y); a = cover(d); float share = fract(x.w * .5) * 2., go = floor(x.w * .5) / 64.;\n    if (share > .001 && (h.y - p.y) < share * 2. * h.y) c = x.rgb;\n    float t = (p.y + p.x * .2) / k.z + go; float side = n.x * .96; float lamp = sqrt(max(0., 1. - side * side));\n    c = yarn(c, (p.x - p.y * .2) / k.z + floor(t) * 3.7, fract(t), k.z) * .95 * (.5 + .6 * lamp - .1 * n.x); c += .08 * smoothstep(.55, 0., length(n - vec2(-.38, -.42)));\n  } else if (kind == 4) {\n    vec2 q = vec2(max(abs(p.x) - (h.x - h.y), 0.) * sign(p.x), p.y); float r = length(q); a = cover(r - h.y);\n    if (k.z < .5) { vec2 f = q / h.y; vec2 w = vec2(f.x * turn.y - f.y * turn.x, f.x * turn.x + f.y * turn.y); float z = sqrt(max(0., 1. - dot(f, f)));\n      float lamp = max(dot(vec3(w, z), vec3(-.36, -.52, .78)), 0.); c = yarn(c, (p.x + k.y) / (h.y * 2.), f.y * .5 + .5, h.y * 2.) * (.6 + .5 * lamp) + .07 * pow(lamp, 9.); }\n  } else if (kind == 0) {\n    float d = box(p, h, k.y); a = cover(d); c *= 1. - x.w * n.y; if (k.z > 0.) c = mix(c, x.rgb, cover(-(d + k.z)));\n  } else if (kind == 1) { float d = box(p, h - k.z, k.y - k.z); a = 1. - smoothstep(-k.z, k.z, d); a *= a;\n  } else if (kind == 5) {\n    float d = box(p, h, k.y); a = cover(d); bool lie = h.x > h.y; float u = lie ? p.x : p.y, v = lie ? p.y : p.x, hv = lie ? h.y : h.x; float s = v / hv;\n    float g = sin(v * .55 + sin(u * .035) * 2.4 + sin(u * .011 + 2.) * 3.) * .5 + .5; c *= (.8 + .3 * sqrt(max(0., 1. - s * s * .9)) - .12 * s) * (.93 + .1 * g); c += .1 * smoothstep(.35, .0, abs(s + .45));\n  } else if (kind == 6) { vec4 t = texture(glyphs, x.xy + (n * .5 + .5) * x.zw); if (max(abs(n.x), abs(n.y)) > 1.) discard; float e = t.g * k.z; a = max(t.r, e); c = mix(vec3(.16, .11, .26), c, a > 0. ? t.r / max(a, .001) : 0.);\n  } else if (kind == 7) { c = texture(back, x.xy + (n * .5 + .5) * x.zw).rgb * col.rgb;\n  } else if (kind == 8) { float d = box(p, h - k.z, k.y - k.z); a = exp(-abs(d) * abs(d) / (k.z * k.z * .16));\n  } else if (kind == 9) {\n    float d = box(p, h, k.y); a = cover(d); float e = smoothstep(-h.x * .3, 0., d); float s = fract((p.x + p.y * .6) / h.x * .9 + .2); float w = smoothstep(.0, .05, s) * smoothstep(.34, .3, s) * .5 + smoothstep(.42, .45, s) * smoothstep(.53, .5, s) * .4;\n    c = mix(c, vec3(1.), max(e * .75, w)); a *= .5 + .4 * e + .3 * w;\n  } else if (kind == 10) {\n    float d = box(p, h, k.y); a = cover(d); vec2 q = p / vec2(k.z * 1.7, k.z); float row = floor(q.y); float u = fract(q.x + mod(row, 2.) * .5) * 2. - 1.; float v = fract(q.y) * 2. - 1.;\n    c *= (.62 + .5 * sqrt(max(0., 1. - u * u * .85)) * sqrt(max(0., 1. - v * v * .7))) * (1.04 - .16 * n.y - .12 * abs(n.x) * abs(n.x));\n  } else if (kind == 11) { vec2 q = abs(n); float r = pow(q.x, .55) + pow(q.y, .55); a = smoothstep(1., .55, r); c = mix(c, vec3(1.), smoothstep(.8, .3, r));\n  } else {\n    float d = box(p, h, k.y); a = cover(d); vec2 q = p / k.z; float g = grain(q * 9.) * .5 + grain(q * 3.7 + 9.) * .5; c *= .97 + .05 * g - .05 * n.y; c = mix(c, c * 1.12, cover(-(d + 2.5)) * .6);\n    float stitch = abs(d + k.z * .55); float dash = step(.42, fract((abs(p.x) > h.x - k.y ? p.y : p.x) / (k.z * .7))); c = mix(c, c * .78, smoothstep(1.6, .6, stitch) * dash);\n  }\n  a *= col.a; if (a <= .002) discard; o = vec4(clamp(c, 0., 1.) * a, a);\n}');
    this.kt_1 = this.it_1.vt(this.jt_1, 'view');
    this.lt_1 = this.it_1.vt(this.jt_1, 'glyphs');
    this.mt_1 = this.it_1.vt(this.jt_1, 'back');
    this.nt_1 = this.it_1.vt(this.jt_1, 'wool');
    this.ot_1 = this.it_1.wt();
    this.pt_1 = new Float32Array(32768);
    this.qt_1 = 0;
  }
  protoOf(Paint).xt = function () {
    this.qt_1 = 0;
  };
  protoOf(Paint).yt = function (w, h, sky) {
    this.it_1.zt(w, h, (sky >> 16 & 255) / 255.0, (sky >> 8 & 255) / 255.0, (sky & 255) / 255.0);
    this.it_1.au(this.pt_1, imul(this.qt_1, 16));
    this.it_1.bu(this.jt_1);
    this.it_1.cu(this.kt_1, 2.0 / w, 2.0 / h, 0.0, 0.0);
    this.it_1.du(this.lt_1, 0);
    this.it_1.du(this.mt_1, 1);
    this.it_1.du(this.nt_1, 2);
    this.it_1.eu();
    if (this.qt_1 > 0) {
      this.it_1.fu(this.ot_1, this.qt_1);
    }
  };
  protoOf(Paint).rt = function (kind, x, y, hw, hh, angle, p, q, rgb, light, alpha, s, t, u, v) {
    if (alpha <= 0.003 || hw <= 0.0 || hh <= 0.0)
      return Unit_instance;
    if (imul(this.qt_1, 16) === this.pt_1.length)
      this.pt_1 = copyOf_2(this.pt_1, imul(this.pt_1.length, 2));
    var _unary__edvuaz = this.qt_1;
    this.qt_1 = _unary__edvuaz + 1 | 0;
    var o = imul(_unary__edvuaz, 16);
    var a = this.pt_1;
    a[o] = x;
    a[o + 1 | 0] = y;
    a[o + 2 | 0] = hw;
    a[o + 3 | 0] = hh;
    a[o + 4 | 0] = angle;
    a[o + 5 | 0] = kind;
    a[o + 6 | 0] = p;
    a[o + 7 | 0] = q;
    a[o + 8 | 0] = (rgb >> 16 & 255) / 255.0 * light;
    a[o + 9 | 0] = (rgb >> 8 & 255) / 255.0 * light;
    a[o + 10 | 0] = (rgb & 255) / 255.0 * light;
    a[o + 11 | 0] = alpha > 1.0 ? 1.0 : alpha;
    a[o + 12 | 0] = s;
    a[o + 13 | 0] = t;
    a[o + 14 | 0] = u;
    a[o + 15 | 0] = v;
  };
  protoOf(Paint).gu = function (kind, x, y, hw, hh, angle, p, q, rgb, light, alpha, s, t, u, v, $super) {
    s = s === VOID ? 0.0 : s;
    t = t === VOID ? 0.0 : t;
    u = u === VOID ? 0.0 : u;
    v = v === VOID ? 0.0 : v;
    var tmp;
    if ($super === VOID) {
      this.rt(kind, x, y, hw, hh, angle, p, q, rgb, light, alpha, s, t, u, v);
      tmp = Unit_instance;
    } else {
      tmp = $super.rt.call(this, kind, x, y, hw, hh, angle, p, q, rgb, light, alpha, s, t, u, v);
    }
    return tmp;
  };
  protoOf(Paint).hu = function (x, y, hw, hh, radius, rgb, alpha, border, edge, slope, angle) {
    return second(this, 0.0, x, y, hw, hh, angle, radius, border, rgb, 1.0, alpha, edge, slope);
  };
  protoOf(Paint).iu = function (x, y, hw, hh, radius, rgb, alpha, border, edge, slope, angle, $super) {
    alpha = alpha === VOID ? 1.0 : alpha;
    border = border === VOID ? 0.0 : border;
    edge = edge === VOID ? 0 : edge;
    slope = slope === VOID ? 0.0 : slope;
    angle = angle === VOID ? 0.0 : angle;
    var tmp;
    if ($super === VOID) {
      this.hu(x, y, hw, hh, radius, rgb, alpha, border, edge, slope, angle);
      tmp = Unit_instance;
    } else {
      tmp = $super.hu.call(this, x, y, hw, hh, radius, rgb, alpha, border, edge, slope, angle);
    }
    return tmp;
  };
  protoOf(Paint).ju = function (x, y, hw, hh, radius, soft, alpha) {
    return this.gu(1.0, x, y, hw + soft, hh + soft, 0.0, radius + soft, soft, 2758198, 1.0, alpha);
  };
  protoOf(Paint).ku = function (x, y, hw, hh, rgb, light, alpha, back, kind) {
    return this.gu(2.0, x, back ? y + hh * 0.16 : y, hw * 1.4, hh * 1.8, 0.0, back ? 1.0 : 0.0, 0.0, rgb, light, alpha, (kind & 3) * 0.25);
  };
  protoOf(Paint).lu = function (x, y, hw, hh, rgb, light, alpha, back, kind, $super) {
    light = light === VOID ? 1.0 : light;
    alpha = alpha === VOID ? 1.0 : alpha;
    back = back === VOID ? false : back;
    kind = kind === VOID ? 0 : kind;
    var tmp;
    if ($super === VOID) {
      this.ku(x, y, hw, hh, rgb, light, alpha, back, kind);
      tmp = Unit_instance;
    } else {
      tmp = $super.ku.call(this, x, y, hw, hh, rgb, light, alpha, back, kind);
    }
    return tmp;
  };
  protoOf(Paint).mu = function (x, y, hw, hh, radius, pitch, turn, rgb, light, alpha, other, share, angle) {
    var tmp = coerceIn_0(share, 0.0, 1.0);
    // Inline function 'kotlin.math.floor' call
    // Inline function 'kotlin.math.floor' call
    var x_0 = (turn - Math.floor(turn)) * 64.0;
    var tmp$ret$1 = Math.floor(x_0);
    return second(this, 3.0, x, y, hw, hh, angle, radius, pitch, rgb, light, alpha, other, tmp + 2.0 * tmp$ret$1);
  };
  protoOf(Paint).nu = function (x, y, hw, hh, radius, pitch, turn, rgb, light, alpha, other, share, angle, $super) {
    light = light === VOID ? 1.0 : light;
    alpha = alpha === VOID ? 1.0 : alpha;
    other = other === VOID ? 0 : other;
    share = share === VOID ? 0.0 : share;
    angle = angle === VOID ? 0.0 : angle;
    var tmp;
    if ($super === VOID) {
      this.mu(x, y, hw, hh, radius, pitch, turn, rgb, light, alpha, other, share, angle);
      tmp = Unit_instance;
    } else {
      tmp = $super.mu.call(this, x, y, hw, hh, radius, pitch, turn, rgb, light, alpha, other, share, angle);
    }
    return tmp;
  };
  protoOf(Paint).ou = function (x0, y0, x1, y1, r, along, rgb, light, alpha, plain) {
    var dx = x1 - x0;
    var dy = y1 - y0;
    var tmp = (x0 + x1) / 2;
    var tmp_0 = (y0 + y1) / 2;
    // Inline function 'kotlin.math.sqrt' call
    var x = dx * dx + dy * dy;
    var tmp_1 = Math.sqrt(x) / 2 + r;
    // Inline function 'kotlin.math.atan2' call
    var tmp$ret$1 = Math.atan2(dy, dx);
    this.gu(4.0, tmp, tmp_0, tmp_1, r, tmp$ret$1, along, plain ? 1.0 : 0.0, rgb, light, alpha);
  };
  protoOf(Paint).pu = function (x0, y0, x1, y1, r, along, rgb, light, alpha, plain, $super) {
    light = light === VOID ? 1.0 : light;
    alpha = alpha === VOID ? 1.0 : alpha;
    plain = plain === VOID ? false : plain;
    var tmp;
    if ($super === VOID) {
      this.ou(x0, y0, x1, y1, r, along, rgb, light, alpha, plain);
      tmp = Unit_instance;
    } else {
      tmp = $super.ou.call(this, x0, y0, x1, y1, r, along, rgb, light, alpha, plain);
    }
    return tmp;
  };
  protoOf(Paint).qu = function (x, y, hw, hh, radius, rgb, light, alpha, angle) {
    return this.gu(5.0, x, y, hw, hh, angle, radius, 0.0, rgb, light, alpha);
  };
  protoOf(Paint).ru = function (x, y, hw, hh, radius, rgb, light, alpha, angle, $super) {
    rgb = rgb === VOID ? 14262374 : rgb;
    light = light === VOID ? 1.0 : light;
    alpha = alpha === VOID ? 1.0 : alpha;
    angle = angle === VOID ? 0.0 : angle;
    var tmp;
    if ($super === VOID) {
      this.qu(x, y, hw, hh, radius, rgb, light, alpha, angle);
      tmp = Unit_instance;
    } else {
      tmp = $super.qu.call(this, x, y, hw, hh, radius, rgb, light, alpha, angle);
    }
    return tmp;
  };
  protoOf(Paint).su = function (x, y, hw, hh, radius, cell, rgb, light, alpha) {
    return this.gu(10.0, x, y, hw, hh, 0.0, radius, cell, rgb, light, alpha);
  };
  protoOf(Paint).tu = function (x, y, hw, hh, radius, thick, rgb, alpha) {
    return this.gu(8.0, x, y, hw + thick, hh + thick, 0.0, radius + thick, thick, rgb, 1.0, alpha);
  };
  protoOf(Paint).uu = function (x, y, hw, hh, radius, alpha) {
    return this.gu(9.0, x, y, hw, hh, 0.0, radius, 0.0, 12577279, 1.0, alpha);
  };
  protoOf(Paint).vu = function (x, y, r, angle, rgb, alpha) {
    return this.gu(11.0, x, y, r, r, angle, 0.0, 0.0, rgb, 1.0, alpha);
  };
  protoOf(Paint).wu = function (x, y, hw, hh, radius, cell, rgb, alpha) {
    return this.gu(12.0, x, y, hw, hh, 0.0, radius, cell, rgb, 1.0, alpha);
  };
  protoOf(Paint).xu = function (x, y, hw, hh, radius, cell, rgb, alpha, $super) {
    alpha = alpha === VOID ? 1.0 : alpha;
    var tmp;
    if ($super === VOID) {
      this.wu(x, y, hw, hh, radius, cell, rgb, alpha);
      tmp = Unit_instance;
    } else {
      tmp = $super.wu.call(this, x, y, hw, hh, radius, cell, rgb, alpha);
    }
    return tmp;
  };
  protoOf(Paint).yu = function (x, y, hw, hh, u0, v0, uw, vh, light, alpha) {
    return this.rt(7.0, x, y, hw, hh, 0.0, 0.0, 0.0, 16777215, light, alpha, u0, v0, uw, vh);
  };
  protoOf(Paint).zu = function (i, x, y, h, rgb, alpha, edge, angle) {
    var k = h * 100.0 / 74.0 / 0.705 / 2;
    var c = i % 10 | 0;
    var r = i / 10 | 0;
    this.rt(6.0, x, y, k, k, angle, 0.0, edge, rgb, 1.0, alpha, (c * 100.0 + 0.5) / 1024.0, (r * 100.0 + 0.5) / 512.0, (100.0 - 1) / 1024.0, (100.0 - 1) / 512.0);
  };
  protoOf(Paint).av = function (i, x, y, h, rgb, alpha, edge, angle, $super) {
    alpha = alpha === VOID ? 1.0 : alpha;
    edge = edge === VOID ? 1.0 : edge;
    angle = angle === VOID ? 0.0 : angle;
    var tmp;
    if ($super === VOID) {
      this.zu(i, x, y, h, rgb, alpha, edge, angle);
      tmp = Unit_instance;
    } else {
      tmp = $super.zu.call(this, i, x, y, h, rgb, alpha, edge, angle);
    }
    return tmp;
  };
  protoOf(Paint).bv = function (v, x, y, h, rgb, alpha, edge) {
    return this.cv(v.toString(), x, y, h, rgb, alpha, edge);
  };
  protoOf(Paint).dv = function (v, x, y, h, rgb, alpha, edge, $super) {
    alpha = alpha === VOID ? 1.0 : alpha;
    edge = edge === VOID ? 1.0 : edge;
    var tmp;
    if ($super === VOID) {
      this.bv(v, x, y, h, rgb, alpha, edge);
      tmp = Unit_instance;
    } else {
      tmp = $super.bv.call(this, v, x, y, h, rgb, alpha, edge);
    }
    return tmp;
  };
  protoOf(Paint).cv = function (s, x, y, h, rgb, alpha, edge) {
    var em = h / 0.705;
    var w = 0.0;
    var inductionVariable = 0;
    var last = s.length;
    while (inductionVariable < last) {
      var c = charCodeAt(s, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      w = w + Glyphs_getInstance().ht_1[indexOf_1('0123456789+\xD7?!/', c)] * em * 0.94;
    }
    var at = x - w / 2;
    var inductionVariable_0 = 0;
    var last_0 = s.length;
    while (inductionVariable_0 < last_0) {
      var c_0 = charCodeAt(s, inductionVariable_0);
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var i = indexOf_1('0123456789+\xD7?!/', c_0);
      var o = Glyphs_getInstance().ht_1[i] * em * 0.94;
      this.av(i, at + o / 2, y, h, rgb, alpha, edge);
      at = at + o;
    }
  };
  protoOf(Paint).ev = function (s, x, y, h, rgb, alpha, edge, $super) {
    alpha = alpha === VOID ? 1.0 : alpha;
    edge = edge === VOID ? 1.0 : edge;
    var tmp;
    if ($super === VOID) {
      this.cv(s, x, y, h, rgb, alpha, edge);
      tmp = Unit_instance;
    } else {
      tmp = $super.cv.call(this, s, x, y, h, rgb, alpha, edge);
    }
    return tmp;
  };
  var properties_initialized_Paint_kt_xxh1e6;
  function _init_properties_Paint_kt__9b09nw() {
    if (!properties_initialized_Paint_kt_xxh1e6) {
      properties_initialized_Paint_kt_xxh1e6 = true;
      // Inline function 'kotlin.intArrayOf' call
      PALETTE = new Int32Array([14826054, 16746534, 16763700, 3451988, 2539213, 3171038, 8933078, 16745658, 9197624, 16314078, 3685460, 11197002]);
    }
  }
  function get_GROUND() {
    _init_properties_Scene_kt__amsuee();
    return GROUND;
  }
  var GROUND;
  function _get_p__7mlotd($this) {
    var tmp = $this.uf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('p');
    }
  }
  function lay($this) {
    var tmp0_safe_receiver = $this.vf_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.fv($this.kg_1, $this.lg_1, $this.mg_1, $this.ng_1);
    }
  }
  function Bit(x, y, vx, vy, size, rgb, life, star, age) {
    age = age === VOID ? 0.0 : age;
    this.gv_1 = x;
    this.hv_1 = y;
    this.iv_1 = vx;
    this.jv_1 = vy;
    this.kv_1 = size;
    this.lv_1 = rgb;
    this.mv_1 = life;
    this.nv_1 = star;
    this.ov_1 = age;
  }
  function burst($this, x, y, n, rgb, power, star) {
    var tmp0 = $this.wf_1;
    // Inline function 'kotlin.math.min' call
    var b = $this.xf_1;
    var u = Math.min(tmp0, b) * 0.01;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.rg_1.k() > 260)
          return Unit_instance;
        var a = $this.sg_1.q8() * 6.283;
        var v = (0.4 + $this.sg_1.q8()) * power * u * 34;
        var tmp0_0 = $this.rg_1;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$4 = Math.sin(a);
        // Inline function 'kotlin.collections.plusAssign' call
        var element = new Bit(x, y, tmp, tmp$ret$4 * v - power * u * 10, u * (star ? 1.5 : 0.8) * (0.6 + $this.sg_1.q8()), rgb, 0.35 + $this.sg_1.q8() * 0.45, star);
        tmp0_0.f(element);
      }
       while (inductionVariable < n);
  }
  function sparkle($this, s) {
    var c = s.gf_1;
    var inductionVariable = 0;
    var last = c.ll_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp;
        var containsUpper = get_PALETTE().length - 1 | 0;
        var containsArg = c.jl_1[i];
        if (0 <= containsArg ? containsArg <= containsUpper : false) {
          tmp = get_PALETTE()[c.jl_1[i]];
        } else {
          tmp = 16777215;
        }
        var rgb = tmp;
        switch (c.gl_1[i].v1_1) {
          case 2:
            burst($this, c.hl_1[i], c.il_1[i], 1, rgb, 0.3, false);
            break;
          case 3:
            burst($this, c.hl_1[i], c.il_1[i], 9, rgb, 0.8, false);
            burst($this, c.hl_1[i], c.il_1[i], 5, 16769658, 0.9, true);
            break;
          case 4:
            burst($this, c.hl_1[i], c.il_1[i], 9, 16777215, 0.9, true);
            break;
          case 7:
          case 9:
            burst($this, c.hl_1[i], c.il_1[i], 12, rgb, 1.0, false);
            burst($this, c.hl_1[i], c.il_1[i], 9, 16769658, 1.1, true);
            break;
          case 13:
            burst($this, c.hl_1[i], c.il_1[i], 12, 14021119, 0.8, false);
            break;
          case 14:
            burst($this, c.hl_1[i], c.il_1[i], 5, 16777215, 0.5, true);
            break;
          case 6:
            burst($this, c.hl_1[i], c.il_1[i], 4, rgb, 0.5, false);
            break;
          default:
            break;
        }
      }
       while (inductionVariable < last);
  }
  function ground($this) {
    var a = $this.hg_1 > 0 ? coerceIn_0(($this.yf_1 - $this.jg_1) / 0.3, 0.0, 1.0) : 0.0;
    if (a < 1.0) {
      var tmp = _get_p__7mlotd($this);
      var tmp_0 = $this.wf_1 / 2.0;
      var tmp_1 = $this.xf_1 / 2.0;
      var tmp_2 = $this.wf_1 / 2.0 + 40;
      var tmp_3 = $this.xf_1 / 2.0 + 40;
      var tmp0 = $this.wf_1;
      // Inline function 'kotlin.math.min' call
      var b = $this.xf_1;
      var tmp$ret$0 = Math.min(tmp0, b);
      tmp.xu(tmp_0, tmp_1, tmp_2, tmp_3, 1.0, tmp$ret$0 * 0.05, get_GROUND()[$this.eg_1]);
    }
    if (a > 0.0) {
      var tmp0_0 = $this.wf_1 / $this.hg_1;
      // Inline function 'kotlin.math.max' call
      var b_0 = $this.xf_1 / $this.ig_1;
      var k = Math.max(tmp0_0, b_0);
      var u = $this.wf_1 / ($this.hg_1 * k);
      var v = $this.xf_1 / ($this.ig_1 * k);
      _get_p__7mlotd($this).yu($this.wf_1 / 2.0, $this.xf_1 / 2.0, $this.wf_1 / 2.0, $this.xf_1 / 2.0, (1 - u) / 2, (1 - v) / 2, u, v, 1.0, a);
    }
  }
  function scarf($this) {
    var ww = $this.mg_1 - $this.kg_1;
    var hh = $this.ng_1 - $this.lg_1;
    if (ww < 9 || hh < 9)
      return Unit_instance;
    var tmp0 = ww * 0.66;
    // Inline function 'kotlin.math.min' call
    var b = hh * 1.05;
    var cw = Math.min(tmp0, b) / 24;
    var ch = cw * 0.92;
    var cx = ($this.kg_1 + $this.mg_1) / 2;
    var y0 = $this.lg_1 + cw * 1.7;
    var fit = coerceAtLeast(numberToInt((hh - cw * 3.4) / (ch * 2)), 1);
    // Inline function 'kotlin.math.max' call
    var a = $this.og_1.k();
    // Inline function 'kotlin.math.min' call
    var b_0 = Math.max(a, 1);
    var n = Math.min(fit, b_0);
    var whole = $this.og_1.k() <= fit;
    var grow = ease(($this.yf_1 - $this.qg_1) / 0.5);
    _get_p__7mlotd($this).ju(cx + cw * 0.4, y0 + n * ch + cw * 0.5, cw * 24 / 2, n * ch, cw, cw, 0.3);
    var tmp;
    if (whole) {
      // Inline function 'kotlin.math.min' call
      // Inline function 'kotlin.math.max' call
      var b_1 = Math.min(fit, 8);
      tmp = Math.max(n, b_1);
    } else {
      tmp = n;
    }
    var goal = tmp;
    var inductionVariable = goal - 1 | 0;
    if (n <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var a_0 = 0.42 * (1 - ((i - n | 0) + 0.5) / ((goal - n | 0) + 1.5));
        var rgb = get_PALETTE()[Companion_getInstance_17().qv_1[i % Companion_getInstance_17().qv_1.length | 0]];
        var inductionVariable_0 = 1;
        if (0 <= inductionVariable_0)
          do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            var y = y0 + ((imul(i, 2) + q | 0) + 0.5) * ch;
            var dx = scarf$sway($this, hh, cw, y0, y);
            var inductionVariable_1 = 0;
            if (inductionVariable_1 < 24)
              do {
                var c = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                _get_p__7mlotd($this).lu(cx + ((c - 12 | 0) + 0.5) * cw + dx, y, cw / 2, ch / 2, rgb, 1.1, a_0, VOID, imul(c, 7) + imul(q, 3) | 0);
              }
               while (inductionVariable_1 < 24);
          }
           while (0 <= inductionVariable_0);
      }
       while (!(i === n));
    var _iterator__ex2g4s = listOf_0([true, false]).g();
    while (_iterator__ex2g4s.h()) {
      var back = _iterator__ex2g4s.i();
      var inductionVariable_2 = n - 1 | 0;
      if (0 <= inductionVariable_2)
        do {
          var i_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + -1 | 0;
          var row = getOrNull_1($this.og_1, ($this.og_1.k() - 1 | 0) - i_0 | 0);
          var inductionVariable_3 = 1;
          if (0 <= inductionVariable_3)
            do {
              var q_0 = inductionVariable_3;
              inductionVariable_3 = inductionVariable_3 + -1 | 0;
              var y_0 = y0 + ((imul(i_0, 2) + q_0 | 0) + 0.5) * ch * (i_0 === 0 ? grow : 1.0 + (grow - 1) / (i_0 + 1 | 0));
              var dx_0 = scarf$sway($this, hh, cw, y0, y_0);
              var inductionVariable_4 = 0;
              if (inductionVariable_4 < 24)
                do {
                  var c_0 = inductionVariable_4;
                  inductionVariable_4 = inductionVariable_4 + 1 | 0;
                  var tmp_0;
                  // Inline function 'kotlin.text.isNullOrEmpty' call
                  if (row == null || charSequenceLength(row) === 0) {
                    tmp_0 = 9;
                  } else {
                    tmp_0 = Char__minus_impl_a2frrh(charCodeAt(row, imul(c_0, row.length) / 24 | 0), _Char___init__impl__6a9atx(97));
                  }
                  var k = tmp_0;
                  _get_p__7mlotd($this).lu(cx + ((c_0 - 12 | 0) + 0.5) * cw + dx_0, y_0, cw / 2, ch / 2, get_PALETTE()[coerceIn(k, 0, 11)], VOID, VOID, back, (imul(c_0, 7) + imul(i_0, 5) | 0) + imul(q_0, 3) | 0);
                }
                 while (inductionVariable_4 < 24);
            }
             while (0 <= inductionVariable_3);
        }
         while (0 <= inductionVariable_2);
    }
    var end = y0 + imul(n, 2) * ch;
    if (whole && goal === n) {
      var row_0 = firstOrNull_0($this.og_1);
      var inductionVariable_5 = 0;
      if (inductionVariable_5 < 24)
        do {
          var c_1 = inductionVariable_5;
          inductionVariable_5 = inductionVariable_5 + 1 | 0;
          var tmp_1;
          // Inline function 'kotlin.text.isNullOrEmpty' call
          if (row_0 == null || charSequenceLength(row_0) === 0) {
            tmp_1 = 9;
          } else {
            tmp_1 = Char__minus_impl_a2frrh(charCodeAt(row_0, imul(c_1, row_0.length) / 24 | 0), _Char___init__impl__6a9atx(97));
          }
          var k_0 = tmp_1;
          var x = cx + ((c_1 - 12 | 0) + 0.5) * cw + scarf$sway($this, hh, cw, y0, end);
          var tmp_2 = _get_p__7mlotd($this);
          // Inline function 'kotlin.math.sin' call
          var x_0 = $this.yf_1 * 1.6 + c_1;
          var tmp$ret$7 = Math.sin(x_0);
          tmp_2.pu(x, end, x + tmp$ret$7 * cw * 0.16, end + cw * 1.15, cw * 0.24, 0.0, get_PALETTE()[coerceIn(k_0, 0, 11)]);
        }
         while (inductionVariable_5 < 24);
    }
    _get_p__7mlotd($this).ju(cx, y0 - cw * 0.1, cw * (12 + 1.6), cw * 0.22, cw * 0.2, cw * 0.3, 0.35);
    _get_p__7mlotd($this).ru(cx, y0 - cw * 0.35, cw * (12 + 1.8), cw * 0.32, cw * 0.3, 14723176);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable_6 = 0;
    var last = indexedObject.length;
    while (inductionVariable_6 < last) {
      var d = indexedObject[inductionVariable_6];
      inductionVariable_6 = inductionVariable_6 + 1 | 0;
      _get_p__7mlotd($this).ju(cx + d * cw * (12 + 1.9), y0, cw * 0.5, cw * 0.4, cw * 0.5, cw * 0.3, 0.3);
      _get_p__7mlotd($this).nu(cx + d * cw * (12 + 1.9), y0 - cw * 0.35, cw * 0.75, cw * 0.75, cw, cw * 0.22, 0.0, get_PALETTE()[d < 0 ? 0 : 4], VOID, VOID, VOID, VOID, 0.6);
    }
  }
  function prize($this, s) {
    if (s.if_1.q())
      return Unit_instance;
    var k = spring(($this.yf_1 - $this.pg_1) / 0.6);
    var open = ease(($this.yf_1 - $this.pg_1 - 0.15) / 0.8);
    _get_p__7mlotd($this).iu($this.wf_1 / 2.0, $this.xf_1 / 2.0, $this.wf_1 / 2.0, $this.xf_1 / 2.0, 0.0, 1970736, 0.35 * ease(($this.yf_1 - $this.pg_1) / 0.3));
    var tall = $this.xf_1 > $this.wf_1;
    var tmp0 = $this.wf_1 * 0.8;
    // Inline function 'kotlin.math.min' call
    var b = $this.xf_1 * 0.95;
    var ww = Math.min(tmp0, b);
    var n = s.if_1.k();
    // Inline function 'kotlin.math.max' call
    var b_0 = imul(28 / n | 0, n);
    var cols = Math.max(n, b_0);
    var cw = ww / cols;
    var ch = cw * 0.92;
    var tmp0_0 = $this.wf_1;
    // Inline function 'kotlin.math.min' call
    var b_1 = $this.xf_1;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = Math.min(tmp0_0, b_1) * 0.13 / ch;
    // Inline function 'kotlin.math.max' call
    var b_2 = roundToInt(this_0);
    var rows = Math.max(4, b_2);
    var y0 = $this.lg_1 + (tall ? $this.xf_1 * 0.035 : $this.xf_1 * 0.02) + (1 - k) * (-$this.xf_1 | 0) * 0.2;
    var show = ww * open;
    _get_p__7mlotd($this).ju($this.wf_1 / 2.0, y0 + rows * ch / 2 + cw * 0.4, show / 2, rows * ch / 2, cw, cw, 0.4);
    var _iterator__ex2g4s = listOf_0([true, false]).g();
    while (_iterator__ex2g4s.h()) {
      var back = _iterator__ex2g4s.i();
      var inductionVariable = rows - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var q = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < cols)
            $l$loop: do {
              var c = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var x = $this.wf_1 / 2.0 - ww / 2 + (c + 0.5) * cw;
              // Inline function 'kotlin.math.abs' call
              var x_0 = x - $this.wf_1 / 2.0;
              if (Math.abs(x_0) > show / 2)
                continue $l$loop;
              var tmp = _get_p__7mlotd($this);
              var tmp_0 = y0 + (q + 0.5) * ch;
              // Inline function 'kotlin.math.sin' call
              var x_1 = $this.yf_1 * 2.1 + c * 0.23;
              var tmp$ret$6 = Math.sin(x_1);
              tmp.lu(x, tmp_0 + tmp$ret$6 * ch * 0.35, cw / 2, ch / 2, get_PALETTE()[s.if_1.j(imul(c, n) / cols | 0)], VOID, VOID, back, imul(c, 7) + imul(q, 3) | 0);
            }
             while (inductionVariable_0 < cols);
        }
         while (0 <= inductionVariable);
    }
    if (open > 0.97) {
      // Inline function 'kotlin.intArrayOf' call
      var indexedObject = new Int32Array([-1, 1]);
      var inductionVariable_1 = 0;
      var last = indexedObject.length;
      while (inductionVariable_1 < last) {
        var d = indexedObject[inductionVariable_1];
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < rows)
          do {
            var q_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var x_2 = $this.wf_1 / 2.0 + d * ww / 2;
            // Inline function 'kotlin.math.sin' call
            var x_3 = $this.yf_1 * 2.1 + (d < 0 ? 0 : cols) * 0.23;
            var dy = Math.sin(x_3) * ch * 0.35;
            var tmp_1 = _get_p__7mlotd($this);
            var tmp_2 = y0 + (q_0 + 0.5) * ch + dy;
            var tmp_3 = x_2 + d * cw * 1.6;
            var tmp_4 = y0 + (q_0 + 0.5) * ch + dy;
            // Inline function 'kotlin.math.sin' call
            var x_4 = $this.yf_1 * 3 + q_0;
            var tmp$ret$9 = Math.sin(x_4);
            tmp_1.pu(x_2, tmp_2, tmp_3, tmp_4 + tmp$ret$9 * ch * 0.2, cw * 0.26, 0.0, get_PALETTE()[s.if_1.j(d < 0 ? 0 : n - 1 | 0)]);
          }
           while (inductionVariable_2 < rows);
      }
    }
  }
  function Companion_17() {
    Companion_instance_17 = this;
    this.pv_1 = 24;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.qv_1 = new Int32Array([4, 2, 7, 11, 6, 1, 5, 0]);
  }
  var Companion_instance_17;
  function Companion_getInstance_17() {
    if (Companion_instance_17 == null)
      new Companion_17();
    return Companion_instance_17;
  }
  function scarf$sway(this$0, hh, cw, y0, y) {
    // Inline function 'kotlin.math.sin' call
    var x = this$0.yf_1 * 1.1 + y / hh * 2.2;
    return Math.sin(x) * cw * 0.5 * coerceAtLeast_0((y - y0) / hh, 0.0);
  }
  function Scene(gpu, tick) {
    Companion_getInstance_17();
    this.sf_1 = gpu;
    this.tf_1 = tick;
    this.vf_1 = null;
    this.wf_1 = 1;
    this.xf_1 = 1;
    this.yf_1 = 0.0;
    this.zf_1 = false;
    this.ag_1 = true;
    this.bg_1 = false;
    this.cg_1 = false;
    this.dg_1 = -1;
    this.eg_1 = 0;
    this.fg_1 = false;
    this.gg_1 = null;
    this.hg_1 = 0.0;
    this.ig_1 = 0.0;
    this.jg_1 = -9.0;
    this.kg_1 = 0.0;
    this.lg_1 = 0.0;
    this.mg_1 = 0.0;
    this.ng_1 = 0.0;
    this.og_1 = emptyList();
    this.pg_1 = -9.0;
    this.qg_1 = 0.0;
    this.rg_1 = ArrayList_init_$Create$();
    this.sg_1 = Random_0(5);
    this.tg_1 = new Float32Array(4);
    this.ug_1 = null;
    this.vg_1 = new Float32Array(300);
    this.wg_1 = 0;
    this.xg_1 = 0.0;
    this.yg_1 = 1 / 60.0;
    this.zg_1 = new Float32Array(3);
  }
  protoOf(Scene).xl = function (v) {
    this.zf_1 = v;
    var tmp0_safe_receiver = this.vf_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.jf_1 = v;
    }
  };
  protoOf(Scene).rv = function (v) {
    this.ag_1 = v;
    var tmp0_safe_receiver = this.vf_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.kf_1 = v;
    }
  };
  protoOf(Scene).am = function (v) {
    // Inline function 'kotlin.mod' call
    var r = v % 5 | 0;
    var x = r + (5 & ((r ^ 5) & (r | (-r | 0))) >> 31) | 0;
    if (!(this.eg_1 === x) || !this.fg_1) {
      this.eg_1 = x;
      this.fg_1 = true;
      var tmp0_safe_receiver = this.gg_1;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(x);
    }
  };
  protoOf(Scene).sv = function (width, height) {
    this.hg_1 = width;
    this.ig_1 = height;
    this.jg_1 = this.yf_1;
  };
  protoOf(Scene).tv = function () {
    this.uf_1 = new Paint(this.sf_1);
  };
  protoOf(Scene).uv = function (width, height) {
    this.wf_1 = width;
    this.xf_1 = height;
    if (this.mg_1 <= 1.0) {
      this.mg_1 = this.wf_1;
      this.ng_1 = this.xf_1;
    }
    lay(this);
  };
  protoOf(Scene).vv = function (l, t, r, b) {
    if (l === this.kg_1 && t === this.lg_1 && r === this.mg_1 && b === this.ng_1)
      return Unit_instance;
    this.kg_1 = l;
    this.lg_1 = t;
    this.mg_1 = r;
    this.ng_1 = b;
    lay(this);
  };
  protoOf(Scene).qh = function (s, scenery, cut) {
    this.vf_1 = s;
    s.jf_1 = this.zf_1;
    s.kf_1 = this.ag_1;
    this.dg_1 = -1;
    this.pg_1 = -9.0;
    if (cut) {
      this.qg_1 = this.yf_1;
      this.rg_1.v3();
    }
    this.am(scenery);
    lay(this);
  };
  protoOf(Scene).gm = function (rows, scenery) {
    this.vf_1 = null;
    this.og_1 = rows;
    this.dg_1 = -1;
    this.pg_1 = -9.0;
    this.qg_1 = this.yf_1;
    this.rg_1.v3();
    this.am(scenery);
  };
  protoOf(Scene).tl = function () {
    this.pg_1 = this.yf_1;
  };
  protoOf(Scene).wv = function (raw) {
    var began = Monotonic_instance.l7();
    var r = coerceIn_0(raw, 0.0, 0.1);
    var tmp = this;
    var tmp_0;
    // Inline function 'kotlin.math.abs' call
    var x = r - this.yg_1;
    if (Math.abs(x) < this.yg_1 * 0.6) {
      tmp_0 = this.yg_1 + (r - this.yg_1) * 0.12;
    } else {
      tmp_0 = r;
    }
    tmp.yg_1 = tmp_0;
    var tmp_1;
    if (this.cg_1) {
      tmp_1 = 0.0;
    } else {
      // Inline function 'kotlin.math.min' call
      var a = this.yg_1;
      tmp_1 = Math.min(a, 0.05);
    }
    var dt = tmp_1;
    var _unary__edvuaz = this.wg_1;
    this.wg_1 = _unary__edvuaz + 1 | 0;
    this.vg_1[_unary__edvuaz] = raw * 1000;
    if (this.wg_1 === this.vg_1.length) {
      this.wg_1 = 0;
      var s = sortedArray(this.vg_1);
      var tmp_2 = this;
      // Inline function 'kotlin.floatArrayOf' call
      tmp_2.tg_1 = new Float32Array([average(s), s[285], s[297], this.xg_1 / 300]);
      this.xg_1 = 0.0;
      var tmp0_safe_receiver = this.ug_1;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(this.tg_1);
    }
    this.yf_1 = this.yf_1 + dt;
    var s_0 = this.vf_1;
    if (!(s_0 == null)) {
      s_0.xv(dt);
      sparkle(this, s_0);
      this.tf_1(dt);
    } else
      this.tf_1(dt);
    var tmp0 = this.wf_1;
    // Inline function 'kotlin.math.min' call
    var b = this.xf_1;
    var g = Math.min(tmp0, b) * 0.012 * 100;
    var gone = ArrayList_init_$Create$();
    var _iterator__ex2g4s = this.rg_1.g();
    while (_iterator__ex2g4s.h()) {
      var b_0 = _iterator__ex2g4s.i();
      b_0.ov_1 = b_0.ov_1 + dt;
      if (b_0.ov_1 > b_0.mv_1) {
        // Inline function 'kotlin.collections.plusAssign' call
        gone.f(b_0);
      }
      b_0.gv_1 = b_0.gv_1 + b_0.iv_1 * dt;
      b_0.hv_1 = b_0.hv_1 + b_0.jv_1 * dt;
      b_0.iv_1 = b_0.iv_1 * (1 - 2.4 * dt);
      b_0.jv_1 = b_0.jv_1 * (1 - 2.4 * dt) + g * dt;
    }
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!gone.q()) {
      this.rg_1.e3(toSet(gone));
    }
    _get_p__7mlotd(this).xt();
    ground(this);
    var q = this.vf_1;
    if (q == null) {
      scarf(this);
    } else {
      q.yv(_get_p__7mlotd(this));
      if (this.dg_1 >= 0) {
        q.zv(this.dg_1, this.zg_1);
        q.aw(_get_p__7mlotd(this), this.zg_1[0], this.zg_1[1], this.zg_1[2]);
      }
      var _iterator__ex2g4s_0 = this.rg_1.g();
      while (_iterator__ex2g4s_0.h()) {
        var b_1 = _iterator__ex2g4s_0.i();
        var k = 1 - b_1.ov_1 / b_1.mv_1;
        if (b_1.nv_1) {
          _get_p__7mlotd(this).vu(b_1.gv_1, b_1.hv_1, b_1.kv_1 * (0.5 + k), b_1.ov_1 * 3, b_1.lv_1, k);
        } else {
          _get_p__7mlotd(this).nu(b_1.gv_1, b_1.hv_1, b_1.kv_1 * k, b_1.kv_1 * k, b_1.kv_1, b_1.kv_1 * 0.5, 0.0, b_1.lv_1, 1.05, k, VOID, VOID, b_1.ov_1 * 5);
        }
      }
      if (this.pg_1 >= 0) {
        prize(this, q);
      }
    }
    if (this.bg_1) {
      _get_p__7mlotd(this).iu(this.wf_1 / 2.0, this.xf_1 / 2.0, this.wf_1 / 2.0, this.xf_1 / 2.0, 0.0, 1970736, 0.25);
    }
    _get_p__7mlotd(this).yt(this.wf_1, this.xf_1, get_GROUND()[this.eg_1]);
    var tmp_3 = this;
    var tmp_4 = this.xg_1;
    // Inline function 'kotlin.Long.div' call
    var this_0 = _Duration___get_inWholeMicroseconds__impl__8oe8vv(ValueTimeMark__elapsedNow_impl_eonqvs(began));
    tmp_3.xg_1 = tmp_4 + toNumber(this_0) / 1000.0;
  };
  protoOf(Scene).bw = function () {
    var tmp0_elvis_lhs = this.vf_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var q = tmp;
    if (this.dg_1 < 0)
      return null;
    q.zv(this.dg_1, this.zg_1);
    return this.zg_1;
  };
  protoOf(Scene).cw = function () {
    var tmp0_safe_receiver = this.vf_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.rf_1;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp1_safe_receiver[2] > 0) {
        tmp_0 = tmp1_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  var properties_initialized_Scene_kt_8ymtvo;
  function _init_properties_Scene_kt__amsuee() {
    if (!properties_initialized_Scene_kt_8ymtvo) {
      properties_initialized_Scene_kt_8ymtvo = true;
      // Inline function 'kotlin.intArrayOf' call
      GROUND = new Int32Array([15580820, 11524514, 12901620, 10147554, 4865400]);
    }
  }
  var static_init_called_3;
  function static_init_3() {
    if (static_init_called_3)
      return Unit_instance;
    static_init_called_3 = true;
    At_LANE_instance = new At('LANE', 0);
    At_FLY_instance = new At('FLY', 1);
    At_SLOT_instance = new At('SLOT', 2);
    At_RIDE_instance = new At('RIDE', 3);
    At_GONE_instance = new At('GONE', 4);
  }
  var At_LANE_instance;
  var At_FLY_instance;
  var At_SLOT_instance;
  var At_RIDE_instance;
  var At_GONE_instance;
  function At(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Reel($outer, id, spool) {
    this.qx_1 = $outer;
    this.dw_1 = id;
    this.ew_1 = spool;
    this.fw_1 = At_LANE_getInstance();
    this.gw_1 = 0.0;
    this.hw_1 = 0.0;
    this.iw_1 = 1.0;
    this.jw_1 = this.ew_1.vc_1;
    this.kw_1 = this.ew_1.wc_1;
    this.lw_1 = this.ew_1.xc_1;
    this.mw_1 = this.ew_1.yc_1;
    this.nw_1 = this.ew_1.k();
    this.ow_1 = 0.0;
    this.pw_1 = 0.0;
    this.qw_1 = 0.0;
    this.rw_1 = 0.0;
    this.sw_1 = -1;
    this.tw_1 = 0.0;
    this.uw_1 = 0.0;
    this.vw_1 = !this.ew_1.zc_1;
    this.ww_1 = false;
    this.xw_1 = 0.0;
    this.yw_1 = 0.0;
    this.zw_1 = 0.0;
    this.ax_1 = 0.0;
    this.bx_1 = -9.0;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = new Int32Array(16);
    while (tmp_0 < 16) {
      tmp_1[tmp_0] = -1;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.cx_1 = tmp_1;
    this.dx_1 = 0;
    this.ex_1 = -9.0;
    this.fx_1 = -1;
    this.gx_1 = 1.0E9;
    this.hx_1 = this.ew_1.vc_1;
    this.ix_1 = this.ew_1.vc_1;
    this.jx_1 = -9.0;
    this.kx_1 = false;
    this.lx_1 = 0.0;
    this.mx_1 = 0.0;
    this.nx_1 = -1;
    this.ox_1 = -1.0;
    this.px_1 = null;
  }
  protoOf(Reel).rx = function (slot, from, to) {
    this.fw_1 = At_FLY_getInstance();
    this.ow_1 = this.gw_1;
    this.pw_1 = this.hw_1;
    this.qw_1 = from;
    this.rw_1 = to;
    this.sw_1 = slot;
  };
  function Act(at, kind, reel, b, c, land) {
    this.sx_1 = at;
    this.tx_1 = kind;
    this.ux_1 = reel;
    this.vx_1 = b;
    this.wx_1 = c;
    this.xx_1 = land;
  }
  function _get_cells__j1rckg($this) {
    var tmp0 = $this.ii_1.bc_1 + 1 | 0;
    // Inline function 'kotlin.math.max' call
    var b = $this.hi_1.gb_1 + ($this.hi_1.hb_1 ? 0 : 1) | 0;
    return Math.max(tmp0, b);
  }
  function sx($this, i) {
    return $this.aj_1 + i * $this.zi_1;
  }
  function lx($this, l) {
    return $this.dj_1 + l * $this.cj_1;
  }
  function ly($this, k) {
    return $this.ej_1 + $this.fj_1 * 0.62 + k * $this.gj_1;
  }
  function cx($this, i) {
    return $this.xi_1 + ((i % $this.ki_1 | 0) + 0.5) * $this.wi_1;
  }
  function cy($this, i) {
    return $this.yi_1 - ((i / $this.ki_1 | 0) + 0.5) * $this.wi_1;
  }
  function swing($this, i) {
    var tmp;
    if (!($this.ji_1 == null)) {
      tmp = 0.0;
    } else {
      var low = ($this.li_1 - (i / $this.ki_1 | 0) | 0) / $this.li_1;
      // Inline function 'kotlin.math.sin' call
      var x = $this.hf_1 * 1.15 + low * 1.7;
      var tmp_0 = Math.sin(x) * 0.16;
      var tmp_1 = $this.nj_1;
      // Inline function 'kotlin.math.sqrt' call
      tmp = (tmp_0 + tmp_1 * Math.sqrt(low)) * low * $this.wi_1;
    }
    return tmp;
  }
  function foot($this, i, q) {
    var x = cx($this, i) + swing($this, i);
    var y = cy($this, i);
    if ($this.ji_1 == null) {
      $this.pj_1[0] = x;
      $this.pj_1[1] = y + $this.wi_1 * 0.85;
    } else {
      var dx = q.gw_1 - x;
      var dy = q.hw_1 - y;
      var tmp = $this.wi_1 * 0.5;
      var tmp0 = $this.wi_1 * 0.5;
      // Inline function 'kotlin.math.hypot' call
      // Inline function 'kotlin.math.max' call
      var b = hypot(dx, dy);
      var k = tmp / Math.max(tmp0, b);
      $this.pj_1[0] = x + dx * k;
      $this.pj_1[1] = y + dy * k;
    }
  }
  function hung($this, i) {
    return $this.hf_1 < $this.ni_1[i];
  }
  function where($this, id) {
    var inductionVariable = 0;
    var last = $this.hi_1.db_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var l = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var i = indexOf_0($this.hi_1.db_1[l], id);
        if (i >= 0)
          return to(l, i - $this.hi_1.cb_1[l] | 0);
      }
       while (inductionVariable <= last);
    return to(-1, 0);
  }
  function _get_round__bsfapp($this) {
    return 2.0 * ($this.ki_1 + $this.li_1 | 0) + 4 * 1.6;
  }
  function way_0($this, station) {
    return station + 0.5 + 1.6 * (station < $this.ki_1 ? 0 : station < ($this.ki_1 + $this.li_1 | 0) ? 1 : station < (imul(2, $this.ki_1) + $this.li_1 | 0) ? 2 : 3);
  }
  function ride_0($this, u) {
    var x = u;
    var left = $this.xi_1 - $this.ij_1;
    var right = $this.xi_1 + $this.ki_1 * $this.wi_1 + $this.ij_1;
    var low = $this.yi_1 + $this.ij_1;
    var high = $this.yi_1 - $this.li_1 * $this.wi_1 - $this.ij_1;
    var c = $this.ij_1;
    if (x < $this.ki_1) {
      $this.sj_1[0] = $this.xi_1 + x * $this.wi_1;
      $this.sj_1[1] = low;
      return Unit_instance;
    }
    x = x - $this.ki_1;
    if (x < 1.6) {
      ride$turn($this, c, x / 1.6, right - c, low - c, 3.141592653589793 / 2);
      return Unit_instance;
    }
    x = x - 1.6;
    if (x < $this.li_1) {
      $this.sj_1[0] = right;
      $this.sj_1[1] = $this.yi_1 - x * $this.wi_1;
      return Unit_instance;
    }
    x = x - $this.li_1;
    if (x < 1.6) {
      ride$turn($this, c, x / 1.6, right - c, high + c, 0.0);
      return Unit_instance;
    }
    x = x - 1.6;
    if (x < $this.ki_1) {
      $this.sj_1[0] = $this.xi_1 + ($this.ki_1 - x) * $this.wi_1;
      $this.sj_1[1] = high;
      return Unit_instance;
    }
    x = x - $this.ki_1;
    if (x < 1.6) {
      ride$turn($this, c, x / 1.6, left + c, high + c, -3.141592653589793 / 2);
      return Unit_instance;
    }
    x = x - 1.6;
    if (x < $this.li_1) {
      $this.sj_1[0] = left;
      $this.sj_1[1] = $this.yi_1 - $this.li_1 * $this.wi_1 + x * $this.wi_1;
      return Unit_instance;
    }
    x = x - $this.li_1;
    ride$turn($this, c, coerceAtMost_0(x / 1.6, 1.0), left + c, low - c, 3.141592653589793);
  }
  function _get_speed__bb4a6u($this) {
    return 30.0 + _get_round__bsfapp($this) * 0.12;
  }
  function Lap(start, wants) {
    this.yx_1 = start;
    this.zx_1 = wants;
  }
  function line($this, station, k) {
    return station < $this.ki_1 ? k < $this.li_1 ? imul(k, $this.ki_1) + station | 0 : -1 : station < ($this.ki_1 + $this.li_1 | 0) ? k < $this.ki_1 ? ((imul(station - $this.ki_1 | 0, $this.ki_1) + $this.ki_1 | 0) - 1 | 0) - k | 0 : -1 : station < (imul(2, $this.ki_1) + $this.li_1 | 0) ? k < $this.li_1 ? (((imul(($this.li_1 - 1 | 0) - k | 0, $this.ki_1) + imul(2, $this.ki_1) | 0) + $this.li_1 | 0) - 1 | 0) - station | 0 : -1 : k < $this.ki_1 ? imul((imul(2, $this.ki_1 + $this.li_1 | 0) - 1 | 0) - station | 0, $this.ki_1) + k | 0 : -1;
  }
  function honest($this, q, tape, from, first) {
    var d = tape.pb_1;
    var n = imul(2, $this.ki_1 + $this.li_1 | 0);
    var tmp = 0;
    var tmp_0 = new Int32Array(n);
    while (tmp < n) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    var wants = tmp_0;
    var tmp_1 = 0;
    var tmp_2 = imul($this.ki_1, $this.li_1);
    var tmp_3 = new Int32Array(tmp_2);
    while (tmp_1 < tmp_2) {
      tmp_3[tmp_1] = -1;
      tmp_1 = tmp_1 + 1 | 0;
    }
    var at = tmp_3;
    var color = q.ew_1.vc_1;
    var next = 0;
    var i = from;
    var end = n;
    if (!(d[from] === 0)) {
      var k = from;
      $l$loop: while (k < tape.qb_1) {
        if (d[k] === 1 && d[k + 1 | 0] === q.dw_1) {
          color = $this.ii_1.zb_1[d[k + 2 | 0]];
          break $l$loop;
        }
        k = k + 4 | 0;
      }
    }
    $l$loop_1: while (i < tape.qb_1) {
      if (d[i + 1 | 0] === q.dw_1) {
        switch (d[i]) {
          case 1:
            while (next < d[i + 3 | 0]) {
              var _unary__edvuaz = next;
              next = _unary__edvuaz + 1 | 0;
              wants[_unary__edvuaz] = color;
            }

            next = next + 1 | 0;
            at[d[i + 2 | 0]] = d[i + 3 | 0];
            break;
          case 2:
            color = q.ew_1.xc_1;
            break;
          case 3:
            end = next;
            break;
          case 5:
            break $l$loop_1;
        }
      }
      if (end < n)
        break $l$loop_1;
      i = i + 4 | 0;
    }
    while (next < end) {
      var _unary__edvuaz_0 = next;
      next = _unary__edvuaz_0 + 1 | 0;
      wants[_unary__edvuaz_0] = color;
    }
    removeAll($this.tj_1, Loom$honest$lambda($this));
    var start = first;
    var again = true;
    var tries = 0;
    $l$loop_2: while (true) {
      var tmp_4;
      if (again) {
        var _unary__edvuaz_1 = tries;
        tries = _unary__edvuaz_1 + 1 | 0;
        tmp_4 = _unary__edvuaz_1 < 200;
      } else {
        tmp_4 = false;
      }
      if (!tmp_4) {
        break $l$loop_2;
      }
      again = false;
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var st = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (wants[st] >= 0) {
            var t = start + way_0($this, st) / _get_speed__bb4a6u($this);
            var k_0 = 0;
            $l$loop_4: while (true) {
              var _unary__edvuaz_2 = k_0;
              k_0 = _unary__edvuaz_2 + 1 | 0;
              var c = line($this, st, _unary__edvuaz_2);
              if (c < 0)
                break $l$loop_4;
              var gone = at[c] >= 0 ? start + way_0($this, at[c]) / _get_speed__bb4a6u($this) : $this.ni_1[c];
              if (gone <= t)
                continue $l$loop_4;
              if ($this.ii_1.zb_1[c] === wants[st] && at[c] < 0 && gone < 1.0E9) {
                start = gone + 0.02 - way_0($this, st) / _get_speed__bb4a6u($this);
                again = true;
              }
              break $l$loop_4;
            }
          }
        }
         while (inductionVariable < n);
      var _iterator__ex2g4s = $this.tj_1.g();
      while (_iterator__ex2g4s.h()) {
        var lap = _iterator__ex2g4s.i();
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < n)
          $l$loop_5: do {
            var st_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (lap.zx_1[st_0] >= 0) {
              var t_0 = lap.yx_1 + way_0($this, st_0) / _get_speed__bb4a6u($this);
              if (t_0 <= $this.hf_1)
                continue $l$loop_5;
              var k_1 = 0;
              var least = 1.0E9;
              $l$loop_8: while (true) {
                var _unary__edvuaz_3 = k_1;
                k_1 = _unary__edvuaz_3 + 1 | 0;
                var c_0 = line($this, st_0, _unary__edvuaz_3);
                if (c_0 < 0)
                  break $l$loop_8;
                if (at[c_0] >= 0) {
                  var u = way_0($this, at[c_0]) / _get_speed__bb4a6u($this);
                  if (start + u <= t_0) {
                    var tmp0 = least;
                    // Inline function 'kotlin.math.min' call
                    var b = t_0 + 0.02 - u;
                    least = Math.min(tmp0, b);
                    continue $l$loop_8;
                  }
                } else if ($this.ni_1[c_0] <= t_0)
                  continue $l$loop_8;
                if ($this.ii_1.zb_1[c_0] === lap.zx_1[st_0] && least < 1.0E9) {
                  var tmp0_0 = start;
                  // Inline function 'kotlin.math.max' call
                  var b_0 = least;
                  start = Math.max(tmp0_0, b_0);
                  again = true;
                }
                break $l$loop_8;
              }
            }
          }
           while (inductionVariable_0 < n);
      }
    }
    var tmp0_1 = $this.tj_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new Lap(start, wants);
    tmp0_1.f(element);
    return start;
  }
  function plan($this, at, kind, reel, b, c, land) {
    b = b === VOID ? 0 : b;
    c = c === VOID ? 0 : c;
    land = land === VOID ? 0.0 : land;
    var i = $this.qi_1.k();
    while (i > 0 && $this.qi_1.j(i - 1 | 0).sx_1 > at) {
      i = i - 1 | 0;
    }
    $this.qi_1.b3(i, new Act(at, kind, reel, b, c, land));
  }
  function slotOf($this, q) {
    if (q.sw_1 >= 0)
      return q.sw_1;
    var _iterator__ex2g4s = $this.qi_1.g();
    while (_iterator__ex2g4s.h()) {
      var a = _iterator__ex2g4s.i();
      if (a.ux_1 === q && a.tx_1 === 5)
        return a.vx_1;
    }
    return -1;
  }
  function stripe($this, k) {
    // Inline function 'kotlin.collections.plusAssign' call
    $this.if_1.f(k);
  }
  function cord($this, p, a, b, alpha) {
    var y = (a.hw_1 + b.hw_1) / 2 + $this.fj_1 * 0.16;
    var mx = (a.gw_1 + b.gw_1) / 2;
    var r = $this.fj_1 * 0.055;
    p.pu(a.gw_1 + $this.fj_1 * 0.3, a.hw_1 + $this.fj_1 * 0.05, mx, y, r, 0.0, 16180160, 1.0, alpha);
    p.pu(mx, y, b.gw_1 - $this.fj_1 * 0.3, b.hw_1 + $this.fj_1 * 0.05, r, $this.fj_1 * 0.4, 16180160, 1.0, alpha);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var d = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      p.pu(mx, y, mx + d * $this.fj_1 * 0.14, y - $this.fj_1 * 0.1, r * 1.2, 0.0, 14826054, 1.0, alpha);
    }
    p.iu(mx, y, r * 1.5, r * 1.5, r, 12593720, alpha);
  }
  function shift($this) {
    var inductionVariable = 0;
    var last = $this.ni_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.qj_1[i] = swing($this, i);
        $this.rj_1[i] = 0.0;
      }
       while (inductionVariable <= last);
    var _iterator__ex2g4s = $this.mi_1.s1().g();
    while (_iterator__ex2g4s.h()) {
      var q = _iterator__ex2g4s.i();
      if ($this.hf_1 < q.ex_1 + 0.3) {
        var inductionVariable_0 = 0;
        var last_0 = q.cx_1.length - 1 | 0;
        if (inductionVariable_0 <= last_0)
          $l$loop: do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var j = q.cx_1[k];
            if (j < 0)
              continue $l$loop;
            var a = $this.hf_1 - $this.ni_1[j];
            if (a >= 0.0 && a < 0.3) {
              var tmp = $this.wi_1 * 0.13;
              // Inline function 'kotlin.math.exp' call
              var x = -a * 15;
              var tmp_0 = tmp * Math.exp(x);
              // Inline function 'kotlin.math.cos' call
              var x_0 = a * 34;
              var tmp$ret$1 = Math.cos(x_0);
              tug($this, j, tmp_0 * tmp$ret$1);
            }
          }
           while (inductionVariable_0 <= last_0);
      }
      var a_0 = (q.gx_1 - $this.hf_1) / 0.04;
      if (a_0 < 1.0 && q.fx_1 >= 0) {
        var f = $this.wi_1 * 0.13 * (1 - a_0) * (1 - a_0);
        tug($this, q.fx_1, f);
        var i_0 = q.fx_1;
        var dx = q.gw_1 - cx($this, i_0);
        var dy = q.hw_1 - cy($this, i_0);
        // Inline function 'kotlin.math.hypot' call
        // Inline function 'kotlin.math.max' call
        var b = hypot(dx, dy);
        var k_0 = f / Math.max(1.0, b);
        var _array__4zh2yp = $this.qj_1;
        _array__4zh2yp[i_0] = _array__4zh2yp[i_0] + dx * k_0;
        var _array__4zh2yp_0 = $this.rj_1;
        _array__4zh2yp_0[i_0] = _array__4zh2yp_0[i_0] + dy * k_0;
      }
    }
  }
  function tug($this, j, f) {
    var c = j % $this.ki_1 | 0;
    var r = j / $this.ki_1 | 0;
    var inductionVariable = -1;
    if (inductionVariable <= 1)
      do {
        var dr = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = -1;
        if (inductionVariable_0 <= 1)
          $l$loop: do {
            var dc = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x = c + dc | 0;
            var y = r + dr | 0;
            if (dr === 0 && dc === 0 || x < 0 || x >= $this.ki_1 || y < 0 || y >= $this.li_1)
              continue $l$loop;
            var k = !(dr === 0) && !(dc === 0) ? f * 0.4 : f;
            var _array__4zh2yp = $this.qj_1;
            var _index_0__fvwizt = imul(y, $this.ki_1) + x | 0;
            _array__4zh2yp[_index_0__fvwizt] = _array__4zh2yp[_index_0__fvwizt] - dc * k;
            var _array__4zh2yp_0 = $this.rj_1;
            var _index_0__fvwizt_0 = imul(y, $this.ki_1) + x | 0;
            _array__4zh2yp_0[_index_0__fvwizt_0] = _array__4zh2yp_0[_index_0__fvwizt_0] + dr * k;
          }
           while (inductionVariable_0 <= 1);
      }
       while (inductionVariable <= 1);
  }
  function bend($this, ax, ay, mx, my, bx, by, tight, u) {
    var v = 1 - u;
    var a = v * v;
    var b = 2 * u * v * tight;
    var c = u * u;
    var k = 1 / (a + b + c);
    $this.pj_1[0] = (a * ax + b * mx + c * bx) * k;
    $this.pj_1[1] = (a * ay + b * my + c * by) * k;
  }
  function far($this, s, l1, l2, tight) {
    var f = s < l1 ? s / l1 : coerceAtLeast_0(1 - (s - l1) / l2, 0.0);
    var u = f / (2 * tight - 2 * f * (tight - 1));
    return s < l1 ? u : 1 - u;
  }
  function thread($this, p, q) {
    var hot = $this.hf_1 < q.bx_1;
    var ax = q.zw_1;
    var ay = q.ax_1;
    var bx = q.gw_1;
    var by = q.hw_1 - (q.fw_1.equals(At_RIDE_getInstance()) ? 0.0 : $this.fj_1 * 0.3);
    var tmp0 = bx - ax;
    // Inline function 'kotlin.math.hypot' call
    var y = by - ay;
    // Inline function 'kotlin.math.max' call
    var b = hypot(tmp0, y);
    var d = Math.max(1.0, b);
    var up = $this.ji_1 == null ? coerceIn_0((ay - by) / ($this.wi_1 * 3), 0.0, 1.0) : 0.0;
    var tmp = (ax + bx) / 2;
    var tmp_0;
    if (bx > $this.xi_1 + $this.ki_1 * $this.wi_1 / 2) {
      // Inline function 'kotlin.math.min' call
      var b_0 = $this.xi_1 + $this.ki_1 * $this.wi_1 + $this.wi_1 * 1.4;
      tmp_0 = Math.min(bx, b_0);
    } else {
      // Inline function 'kotlin.math.max' call
      var b_1 = $this.xi_1 - $this.wi_1 * 1.4;
      tmp_0 = Math.max(bx, b_1);
    }
    var mx = mixed(tmp, tmp_0, up);
    var my = mixed((ay + by) / 2 + d * 0.06, $this.yi_1 + $this.wi_1, up);
    var tight = 1 + 4 * up;
    var tmp0_0 = mx - ax;
    // Inline function 'kotlin.math.hypot' call
    var y_0 = my - ay;
    // Inline function 'kotlin.math.max' call
    var b_2 = hypot(tmp0_0, y_0);
    var l1 = Math.max(1.0, b_2);
    var tmp0_1 = bx - mx;
    // Inline function 'kotlin.math.hypot' call
    var y_1 = by - my;
    // Inline function 'kotlin.math.max' call
    var b_3 = hypot(tmp0_1, y_1);
    var l2 = Math.max(1.0, b_3);
    var side = mx < ax ? -1 : 1;
    var nx = (ay - my) / l1 * side;
    var ny = (mx - ax) / l1 * side;
    var ox2 = (my - by) / l2 * side - nx;
    var oy2 = (bx - mx) / l2 * side - ny;
    var tmp_1;
    if (!hot) {
      tmp_1 = coerceIn_0((q.gx_1 - $this.hf_1) / 0.06, 0.0, 1.0);
    } else if (q.gx_1 > q.bx_1) {
      // Inline function 'kotlin.let' call
      var it = coerceIn_0(($this.hf_1 - q.bx_1) / _get_slip__ddq1vv($this) + 1, 0.0, 1.0);
      tmp_1 = it * it;
    } else {
      tmp_1 = 0.0;
    }
    var u0 = tmp_1;
    // Inline function 'kotlin.math.max' call
    var b_4 = $this.wi_1 * 0.18;
    var r = Math.max(2.0, b_4);
    // Inline function 'kotlin.math.sin' call
    var x = u0 * 3.141592653589793;
    var flick = Math.sin(x) * $this.wi_1 * 0.8 * (1 - u0);
    var soft = (l1 + l2) / ($this.wi_1 * 1.5);
    var u = u0;
    var way = q.tw_1 * r * -2.0;
    var x_0 = 0.0;
    var y_2 = 0.0;
    var hx = 0.0;
    var hy = 0.0;
    var first = true;
    var next = q.gx_1 - $this.hf_1 < 0.15 ? q.fx_1 : -1;
    var since = -1.0;
    if (hot) {
      var inductionVariable = 0;
      if (inductionVariable < 6)
        $l$loop_0: do {
          var m = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var j = q.cx_1[((q.dx_1 - 1 | 0) - m | 0) & 15];
          if (j < 0)
            break $l$loop_0;
          var a = $this.hf_1 - $this.ni_1[j];
          if (a >= _get_hold__d7qa98($this))
            break $l$loop_0;
          // Inline function 'kotlin.math.exp' call
          var x_1 = -a / 0.035;
          var k = 1 - Math.exp(x_1);
          var dc = next >= 0 ? (next % $this.ki_1 | 0) - (j % $this.ki_1 | 0) | 0 : 9;
          var tmp_2;
          if (abs_0(dc) > 1 || abs_0((next / $this.ki_1 | 0) - (j / $this.ki_1 | 0) | 0) > 1) {
            tmp_2 = k;
          } else if (since < 0.0) {
            tmp_2 = 0.0;
          } else {
            // Inline function 'kotlin.math.exp' call
            var x_2 = -since / 0.035;
            tmp_2 = 1 - Math.exp(x_2);
          }
          var k0 = tmp_2;
          var to = dc === 0 || abs_0(dc) > 1 ? -side | 0 : dc;
          next = j;
          since = a;
          var tmp0_2 = cx($this, j) + $this.qj_1[j] - ax;
          // Inline function 'kotlin.math.hypot' call
          var y_3 = cy($this, j) + $this.wi_1 * 0.85 - ay;
          var tmp$ret$14 = hypot(tmp0_2, y_3);
          var loose = 1 - coerceIn_0(1.5 - tmp$ret$14 / ($this.wi_1 * 2), 0.0, 1.0);
          var tmp_3 = $this.wi_1 * 0.35;
          // Inline function 'kotlin.math.exp' call
          var x_3 = -a * 7;
          var high = tmp_3 * Math.exp(x_3) * (1 - a / _get_hold__d7qa98($this));
          var z = mixed($this.wi_1 * 0.25, r, k);
          var rgb = get_PALETTE()[$this.ii_1.zb_1[j]];
          var inductionVariable_0 = -1;
          if (inductionVariable_0 <= 1)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var tmp0_3 = u;
              // Inline function 'kotlin.math.min' call
              var a_0 = far($this, $this.wi_1 * (0.6 + a * 14 + i * 0.3), l1, l2, tight);
              // Inline function 'kotlin.math.max' call
              var b_5 = Math.min(a_0, 0.96);
              u = Math.max(tmp0_3, b_5);
              bend($this, ax, ay, mx, my, bx, by, tight, u);
              var o = high * (i === 0 ? 1.0 : -0.5);
              // Inline function 'kotlin.math.exp' call
              var x_4 = (u0 - u) * soft;
              var f = flick * Math.exp(x_4);
              // Inline function 'kotlin.let' call
              var it_0 = i < 0 ? k0 : k;
              var e = it_0 + (1 - it_0) * loose;
              var x1 = mixed(cx($this, j) + $this.qj_1[j] - imul(i, to) * $this.wi_1 * 0.3, $this.pj_1[0] + nx * o + (nx + ox2 * u) * f, e);
              var y1 = mixed(cy($this, j) + $this.rj_1[j] + $this.wi_1 * (i === 0 ? 0.75 : -0.5), $this.pj_1[1] + ny * o + (ny + oy2 * u) * f, e);
              if (first) {
                x_0 = x1;
                y_2 = y1;
              } else {
                var dx = (x1 - hx) / 4;
                var dy = (y1 - hy) / 4;
                way = piece($this, p, x_0, y_2, hx + dx, hy + dy, z, way, rgb);
                way = piece($this, p, hx + dx, hy + dy, x1 - dx, y1 - dy, z, way, rgb);
                x_0 = x1 - dx;
                y_2 = y1 - dy;
              }
              hx = x1;
              hy = y1;
              first = false;
            }
             while (inductionVariable_0 <= 1);
        }
         while (inductionVariable < 6);
    }
    var rgb_0 = get_PALETTE()[hot || q.fx_1 < 0 ? q.hx_1 : $this.ii_1.zb_1[q.fx_1]];
    var was = get_PALETTE()[q.ix_1];
    var old = $this.hf_1 - q.jx_1;
    var tmp_4;
    if (hot) {
      var tmp_5 = $this.wi_1 * (1.0 + old * 14);
      var tmp_6 = l1 + l2;
      // Inline function 'kotlin.math.max' call
      var b_6 = old - _get_hold__d7qa98($this);
      var tmp$ret$21 = Math.max(0.0, b_6);
      tmp_4 = far($this, tmp_5 + tmp_6 * tmp$ret$21 * 8, l1, l2, tight);
    } else {
      tmp_4 = 2.0;
    }
    var seam = tmp_4;
    if (first) {
      bend($this, ax, ay, mx, my, bx, by, tight, u);
      x_0 = $this.pj_1[0] + (nx + ox2 * u) * flick;
      y_2 = $this.pj_1[1] + (ny + oy2 * u) * flick;
    } else {
      way = piece($this, p, x_0, y_2, hx, hy, r, way, u < seam ? rgb_0 : was);
      x_0 = hx;
      y_2 = hy;
    }
    var from = u;
    var inductionVariable_1 = 1;
    if (inductionVariable_1 <= 10)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var t = from + (1 - from) * i_0 / 10;
        bend($this, ax, ay, mx, my, bx, by, tight, t);
        // Inline function 'kotlin.math.exp' call
        var x_5 = (u0 - t) * soft;
        var o_0 = flick * Math.exp(x_5);
        var x1_0 = $this.pj_1[0] + (nx + ox2 * t) * o_0;
        var y1_0 = $this.pj_1[1] + (ny + oy2 * t) * o_0;
        way = piece($this, p, x_0, y_2, x1_0, y1_0, r, way, (u + t) / 2 < seam ? rgb_0 : was);
        x_0 = x1_0;
        y_2 = y1_0;
        u = t;
      }
       while (inductionVariable_1 <= 10);
  }
  function piece($this, p, x0, y0, x1, y1, r, way, rgb) {
    var tmp0 = x1 - x0;
    // Inline function 'kotlin.math.hypot' call
    var y = y1 - y0;
    var len = hypot(tmp0, y);
    if (len > 0.5) {
      p.pu(x0, y0, x1, y1, r, way, rgb, ((imul(rgb >> 16 & 255, 3) + imul(rgb >> 8 & 255, 6) | 0) + (rgb & 255) | 0) > 2170 ? 0.86 : 1.0);
    }
    return way + len;
  }
  function reel($this, p, q, x, y, z, light, alpha, frozen) {
    var hide = !q.vw_1;
    var c = hide ? 10130344 : get_PALETTE()[q.jw_1];
    var two = q.lw_1 >= 0 && !hide;
    var c2 = two ? get_PALETTE()[q.lw_1] : c;
    var left = (q.kw_1 + q.mw_1 | 0) / q.nw_1;
    var thick = z * (0.27 + 0.13 * (1 - left));
    var cap = z * 0.44;
    var ch = z * 0.1;
    var top = y - z * 0.36;
    var low = y + z * 0.36;
    p.ju(x, y + z * 0.16, z * 0.4, z * 0.34, z * 0.14, z * 0.12, 0.34 * alpha);
    p.nu(x, y, thick, z * 0.33, z * 0.1, z * 0.085, q.tw_1, c, light, alpha, c2, two ? 0.5 : 0.0);
    var _iterator__ex2g4s = listOf_0([to(low, c2), to(top, c)]).g();
    while (_iterator__ex2g4s.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.i();
      var yy = _destruct__k2r9zo.t9();
      var k = _destruct__k2r9zo.u9();
      p.iu(x, yy + ch * 0.35, cap, ch, ch, shade(k, 0.62 * light), alpha);
      p.iu(x, yy, cap, ch, ch, shade(blend(k, 16777215, 0.14), light), alpha, VOID, VOID, 0.16);
      p.iu(x, yy - ch * 0.3, cap * 0.72, ch * 0.26, ch * 0.26, 16777215, 0.22 * alpha);
    }
    if (hide) {
      p.av(12, x, y, z * 0.36, 16777215, alpha);
    } else if (frozen <= 0)
      if (two) {
        p.dv(q.kw_1, x, y - z * 0.15, z * 0.2, 16777215, alpha);
        p.dv(q.mw_1, x, y + z * 0.15, z * 0.2, 16777215, alpha);
      } else if (q.kw_1 > 0) {
        p.dv(q.kw_1, x, y, z * 0.27, 16777215, alpha);
      }
    if ($this.jf_1 && !hide) {
      p.av(15 + q.jw_1 | 0, x + z * 0.33, y - z * 0.34, z * 0.2, 16777215, alpha);
    }
    if (frozen > 0) {
      p.uu(x, y, z * 0.47, z * 0.5, z * 0.14, 0.92 * alpha);
      p.av(29, x, y - z * 0.2, z * 0.25, 16777215, alpha, 0.8);
      p.dv(frozen, x, y + z * 0.17, z * 0.3, 16777215, alpha);
    }
  }
  function _get_hold__d7qa98($this) {
    return $this.ji_1 == null ? 0.17 : 0.11;
  }
  function _get_slip__ddq1vv($this) {
    return $this.ji_1 == null ? 0.11 : 0.06;
  }
  function Companion_18() {
    this.ay_1 = 1.0E9;
    this.by_1 = 0.05;
    this.cy_1 = 1.6;
    this.dy_1 = 0.06;
    this.ey_1 = 0.04;
    this.fy_1 = 0.3;
    this.gy_1 = 0.3;
  }
  var Companion_instance_18;
  function Companion_getInstance_18() {
    return Companion_instance_18;
  }
  function ride$turn(this$0, c, k, cx, cy, from) {
    var a = from - k * 3.141592653589793 / 2;
    // Inline function 'kotlin.math.cos' call
    var tmp$ret$0 = Math.cos(a);
    this$0.sj_1[0] = cx + tmp$ret$0 * c;
    // Inline function 'kotlin.math.sin' call
    var tmp$ret$1 = Math.sin(a);
    this$0.sj_1[1] = cy + tmp$ret$1 * c;
  }
  function Loom$honest$lambda(this$0) {
    return function (it) {
      return it.yx_1 + _get_round__bsfapp(this$0) / _get_speed__bb4a6u(this$0) < this$0.hf_1;
    };
  }
  function play$go(started, this$0, $tape, q, from) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element = q.dw_1;
    started.f(element);
    var tmp0 = this$0.hf_1 + 0.2;
    // Inline function 'kotlin.math.max' call
    var b = this$0.ri_1 + this$0.jj_1 * 1.1 / this$0.wi_1 / _get_speed__bb4a6u(this$0);
    var start = Math.max(tmp0, b);
    var tmp0_0 = this$0.qi_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0_0.g();
      while (_iterator__ex2g4s.h()) {
        var element_0 = _iterator__ex2g4s.i();
        if (element_0.ux_1 === q && element_0.tx_1 === 5) {
          tmp$ret$2 = element_0;
          break $l$block;
        }
      }
      tmp$ret$2 = null;
    }
    var tmp0_safe_receiver = tmp$ret$2;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this$0.qi_1.u3(tmp0_safe_receiver);
      this$0.oi_1[tmp0_safe_receiver.vx_1] = tmp0_safe_receiver.sx_1 + 0.1;
      var tmp0_1 = start;
      // Inline function 'kotlin.math.max' call
      var b_0 = tmp0_safe_receiver.sx_1 + 0.05;
      start = Math.max(tmp0_1, b_0);
    }
    var i = from;
    while (i < $tape.qb_1) {
      if ($tape.pb_1[i] === 1 && $tape.pb_1[i + 1 | 0] === q.dw_1) {
        var u = way_0(this$0, $tape.pb_1[i + 3 | 0]) / _get_speed__bb4a6u(this$0);
        var tmp2 = $tape.pb_1[i + 2 | 0];
        // Inline function 'com.thanhdesign.yarnsortscarf.game.Loom.outer' call
        var station = $tape.pb_1[i + 3 | 0];
        var c = tmp2 % this$0.ki_1 | 0;
        var r = tmp2 / this$0.ki_1 | 0;
        if (station < this$0.ki_1) {
          var inductionVariable = 0;
          if (inductionVariable < r)
            do {
              var k = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              var it = imul(k, this$0.ki_1) + c | 0;
              if (this$0.ni_1[it] < 1.0E9) {
                var tmp0_2 = start;
                // Inline function 'kotlin.math.max' call
                var b_1 = this$0.ni_1[it] + 0.02 - u;
                start = Math.max(tmp0_2, b_1);
              }
            }
             while (inductionVariable < r);
        } else if (station < (this$0.ki_1 + this$0.li_1 | 0)) {
          var inductionVariable_0 = c + 1 | 0;
          var last = this$0.ki_1;
          if (inductionVariable_0 < last)
            do {
              var k_0 = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var it_0 = imul(r, this$0.ki_1) + k_0 | 0;
              if (this$0.ni_1[it_0] < 1.0E9) {
                var tmp0_3 = start;
                // Inline function 'kotlin.math.max' call
                var b_2 = this$0.ni_1[it_0] + 0.02 - u;
                start = Math.max(tmp0_3, b_2);
              }
            }
             while (inductionVariable_0 < last);
        } else if (station < (imul(2, this$0.ki_1) + this$0.li_1 | 0)) {
          var inductionVariable_1 = r + 1 | 0;
          var last_0 = this$0.li_1;
          if (inductionVariable_1 < last_0)
            do {
              var k_1 = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var it_1 = imul(k_1, this$0.ki_1) + c | 0;
              if (this$0.ni_1[it_1] < 1.0E9) {
                var tmp0_4 = start;
                // Inline function 'kotlin.math.max' call
                var b_3 = this$0.ni_1[it_1] + 0.02 - u;
                start = Math.max(tmp0_4, b_3);
              }
            }
             while (inductionVariable_1 < last_0);
        } else {
          var inductionVariable_2 = 0;
          if (inductionVariable_2 < c)
            do {
              var k_2 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var it_2 = imul(r, this$0.ki_1) + k_2 | 0;
              if (this$0.ni_1[it_2] < 1.0E9) {
                var tmp0_5 = start;
                // Inline function 'kotlin.math.max' call
                var b_4 = this$0.ni_1[it_2] + 0.02 - u;
                start = Math.max(tmp0_5, b_4);
              }
            }
             while (inductionVariable_2 < c);
        }
      }
      i = i + 4 | 0;
    }
    start = honest(this$0, q, $tape, from, start);
    this$0.ri_1 = start;
    q.mx_1 = start;
    q.fw_1 = At_FLY_getInstance();
    q.ow_1 = q.gw_1;
    q.pw_1 = q.hw_1;
    q.qw_1 = this$0.hf_1;
    q.rw_1 = start;
    if (q.sw_1 >= 0) {
      this$0.oi_1[q.sw_1] = this$0.hf_1 + 0.1;
      q.sw_1 = -1;
    }
    q.nx_1 = -1;
    q.ox_1 = -1.0;
    this$0.gf_1.hy(Cue_SEND_getInstance(), q.gw_1, q.hw_1, q.jw_1);
    return start;
  }
  function At_LANE_getInstance() {
    static_init_3();
    return At_LANE_instance;
  }
  function At_FLY_getInstance() {
    static_init_3();
    return At_FLY_instance;
  }
  function At_SLOT_getInstance() {
    static_init_3();
    return At_SLOT_instance;
  }
  function At_RIDE_getInstance() {
    static_init_3();
    return At_RIDE_instance;
  }
  function At_GONE_getInstance() {
    static_init_3();
    return At_GONE_instance;
  }
  function Loom(s, stripes) {
    Show.call(this, s, stripes);
    this.hi_1 = s;
    this.ii_1 = this.hi_1.bb_1;
    var tmp = this;
    var tmp_0 = this.hi_1;
    tmp.ji_1 = tmp_0 instanceof Belt ? tmp_0 : null;
    this.ki_1 = this.ii_1.xb_1;
    this.li_1 = this.ii_1.yb_1;
    var tmp_1 = this;
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_0 = this.ii_1.ac_1;
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var index = 0;
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var l = checkIndexOverflow(_unary__edvuaz);
      // Inline function 'kotlin.collections.mapIndexed' call
      // Inline function 'kotlin.collections.mapIndexedTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(item, 10));
      var index_0 = 0;
      var _iterator__ex2g4s_0 = item.g();
      while (_iterator__ex2g4s_0.h()) {
        var item_0 = _iterator__ex2g4s_0.i();
        var _unary__edvuaz_0 = index_0;
        index_0 = _unary__edvuaz_0 + 1 | 0;
        var i = checkIndexOverflow(_unary__edvuaz_0);
        var tmp$ret$5 = new Reel(this, l << 8 | i, item_0);
        destination_0.f(tmp$ret$5);
      }
      destination.f(destination_0);
    }
    // Inline function 'kotlin.collections.associateBy' call
    var this_1 = flatten(destination);
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_1, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination_1 = LinkedHashMap_init_$Create$_0(capacity);
    var _iterator__ex2g4s_1 = this_1.g();
    while (_iterator__ex2g4s_1.h()) {
      var element = _iterator__ex2g4s_1.i();
      var tmp$ret$8 = element.dw_1;
      destination_1.n3(tmp$ret$8, element);
    }
    tmp_1.mi_1 = destination_1;
    var tmp_2 = this;
    var tmp_3 = 0;
    var tmp_4 = imul(this.ki_1, this.li_1);
    var tmp_5 = new Float32Array(tmp_4);
    while (tmp_3 < tmp_4) {
      var tmp_6 = tmp_3;
      tmp_5[tmp_6] = this.hi_1.dc(tmp_6) ? 1.0E9 : -9.0;
      tmp_3 = tmp_3 + 1 | 0;
    }
    tmp_2.ni_1 = tmp_5;
    this.oi_1 = new Float32Array(9);
    var tmp_7 = this;
    var tmp_8 = 0;
    var tmp_9 = this.ii_1.ac_1.k();
    var tmp_10 = new Float32Array(tmp_9);
    while (tmp_8 < tmp_9) {
      var tmp_11 = tmp_8;
      tmp_10[tmp_11] = this.hi_1.cb_1[tmp_11];
      tmp_8 = tmp_8 + 1 | 0;
    }
    tmp_7.pi_1 = tmp_10;
    this.qi_1 = ArrayList_init_$Create$();
    this.ri_1 = -9.0;
    this.si_1 = this.hi_1.ob_1;
    this.ti_1 = -9.0;
    this.ui_1 = -1;
    var tmp_12 = this;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s_2 = this.ii_1.ac_1.g();
    while (_iterator__ex2g4s_2.h()) {
      var element_0 = _iterator__ex2g4s_2.i();
      var tmp_13 = sum;
      // Inline function 'kotlin.collections.sumOf' call
      var sum_0 = 0;
      var _iterator__ex2g4s_3 = element_0.g();
      while (_iterator__ex2g4s_3.h()) {
        var element_1 = _iterator__ex2g4s_3.i();
        var tmp_14 = sum_0;
        sum_0 = tmp_14 + (element_1.xc_1 >= 0 ? 2 : 1) | 0;
      }
      sum = tmp_13 + sum_0 | 0;
    }
    tmp_12.vi_1 = sum;
    this.wi_1 = 1.0;
    this.xi_1 = 0.0;
    this.yi_1 = 0.0;
    this.zi_1 = 1.0;
    this.aj_1 = 0.0;
    this.bj_1 = 0.0;
    this.cj_1 = 1.0;
    this.dj_1 = 0.0;
    this.ej_1 = 0.0;
    this.fj_1 = 1.0;
    this.gj_1 = 1.0;
    this.hj_1 = 3;
    this.ij_1 = 0.0;
    this.jj_1 = 1.0;
    this.kj_1 = 0.0;
    this.lj_1 = 0.0;
    this.mj_1 = 0;
    this.nj_1 = 0.0;
    this.oj_1 = 0.0;
    this.pj_1 = new Float32Array(2);
    this.qj_1 = new Float32Array(imul(this.ki_1, this.li_1));
    this.rj_1 = new Float32Array(imul(this.ki_1, this.li_1));
    var _iterator__ex2g4s_4 = this.mi_1.s1().g();
    while (_iterator__ex2g4s_4.h()) {
      var q = _iterator__ex2g4s_4.i();
      var _destruct__k2r9zo = where(this, q.dw_1);
      var l_0 = _destruct__k2r9zo.t9();
      var k = _destruct__k2r9zo.u9();
      if (k < 0 || l_0 < 0)
        q.fw_1 = At_GONE_getInstance();
      if (k === 0) {
        q.vw_1 = true;
      }
      q.ww_1 = true;
    }
    var inductionVariable = 0;
    var last = this.hi_1.gb_1;
    if (inductionVariable < last)
      do {
        var i_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.hi_1.ib_1[i_0] >= 0) {
          var q_0 = getValue(this.mi_1, this.hi_1.ib_1[i_0]);
          q_0.fw_1 = At_SLOT_getInstance();
          q_0.sw_1 = i_0;
          q_0.vw_1 = true;
          q_0.jw_1 = this.hi_1.jb_1[i_0];
          q_0.kw_1 = this.hi_1.kb_1[i_0];
          q_0.lw_1 = this.hi_1.lb_1[i_0];
          q_0.mw_1 = this.hi_1.mb_1[i_0];
          var tmp_15 = q_0;
          var tmp0 = q_0.nw_1;
          // Inline function 'kotlin.math.max' call
          var b = q_0.kw_1 + q_0.mw_1 | 0;
          tmp_15.nw_1 = Math.max(tmp0, b);
        }
      }
       while (inductionVariable < last);
    this.sj_1 = new Float32Array(2);
    this.tj_1 = ArrayList_init_$Create$();
  }
  protoOf(Loom).iy = function () {
    return this.vi_1;
  };
  protoOf(Loom).jy = function () {
    var ww = this.pf_1 - this.nf_1;
    var hh = this.qf_1 - this.of_1;
    var lanes = this.ii_1.ac_1.k();
    var spots = _get_cells__j1rckg(this);
    this.mj_1 = spots;
    var sideRoom = this.ji_1 == null ? 0.0 : 1.0;
    var right = this.ly() ? this.nf_1 + ww * this.ky() : this.pf_1;
    // Inline function 'kotlin.math.min' call
    var gap = Math.min(ww, hh) * 0.02;
    if (this.ly()) {
      var rw = this.pf_1 - right;
      var tmp = this;
      var tmp0 = rw * 0.97 / spots;
      // Inline function 'kotlin.math.min' call
      var b = hh * 0.2;
      tmp.zi_1 = Math.min(tmp0, b);
      var tmp_0 = this;
      var tmp0_0 = rw * 0.97 / lanes;
      // Inline function 'kotlin.math.min' call
      var b_0 = hh * 0.24;
      tmp_0.cj_1 = Math.min(tmp0_0, b_0);
    } else {
      var tmp_1 = this;
      var tmp0_1 = ww * 0.97 / spots;
      // Inline function 'kotlin.math.min' call
      var b_1 = hh * 0.115;
      tmp_1.zi_1 = Math.min(tmp0_1, b_1);
      var tmp_2 = this;
      var tmp0_2 = ww * 0.97 / lanes;
      // Inline function 'kotlin.math.min' call
      var b_2 = hh * 0.15;
      tmp_2.cj_1 = Math.min(tmp0_2, b_2);
    }
    var tmp_3 = this;
    var tmp0_3 = this.cj_1 * 0.84;
    // Inline function 'kotlin.math.min' call
    var b_3 = this.zi_1 * 1.02;
    tmp_3.fj_1 = Math.min(tmp0_3, b_3);
    this.gj_1 = this.fj_1 * 0.84;
    this.jj_1 = this.fj_1 * (this.ly() ? 0.66 : 0.74);
    var lanesH = this.ly() ? hh - this.zi_1 * 1.45 - gap * 3 : hh * (this.ji_1 == null ? 0.285 : 0.25);
    var tmp_4 = this;
    // Inline function 'kotlin.math.max' call
    var b_4 = numberToInt((lanesH - this.fj_1 * 0.2) / this.gj_1);
    var tmp$ret$6 = Math.max(1, b_4);
    tmp_4.hj_1 = coerceAtMost(tmp$ret$6, 6);
    var mid = this.ly() ? (right + this.pf_1) / 2 : (this.nf_1 + this.pf_1) / 2;
    var top;
    var pw;
    var ph;
    var rod = this.ji_1 == null ? 0.9 : 0.0;
    if (this.ly()) {
      this.bj_1 = this.of_1 + gap + this.zi_1 * 0.52;
      this.ej_1 = this.bj_1 + this.zi_1 * 0.95 + gap;
      this.lj_1 = this.qf_1;
      top = this.of_1;
      pw = right - this.nf_1 - gap * 3;
      ph = hh;
    } else {
      this.ej_1 = this.qf_1 - lanesH;
      this.lj_1 = this.qf_1;
      this.bj_1 = this.ej_1 - this.zi_1 * 0.86;
      top = this.of_1;
      pw = ww;
      ph = this.bj_1 - this.zi_1 * 0.56 - this.of_1 - gap;
    }
    this.kj_1 = this.bj_1 + this.zi_1 * 0.64;
    this.aj_1 = mid - (spots - 1 | 0) * this.zi_1 / 2;
    this.dj_1 = mid - (lanes - 1 | 0) * this.cj_1 / 2;
    var edge = sideRoom * this.jj_1 * 2.1;
    var tmp_5 = this;
    var tmp0_4 = this.ji_1 == null ? pw / (this.ki_1 + 3.7) : (pw * 0.96 - edge) / this.ki_1;
    // Inline function 'kotlin.math.min' call
    var b_5 = (ph * 0.97 - edge) / (this.li_1 + rod + 0.3);
    tmp_5.wi_1 = Math.min(tmp0_4, b_5);
    this.ij_1 = this.jj_1 * 0.56 + this.wi_1 * 0.1;
    var cx = this.ly() ? (this.nf_1 + right) / 2 - gap : mid;
    this.xi_1 = cx - this.ki_1 * this.wi_1 / 2;
    this.yi_1 = top + (ph - (this.li_1 + rod) * this.wi_1) / 2 + rod * this.wi_1 + this.li_1 * this.wi_1;
    var _iterator__ex2g4s = this.mi_1.s1().g();
    while (_iterator__ex2g4s.h()) {
      var q = _iterator__ex2g4s.i();
      if (q.fw_1.equals(At_LANE_getInstance())) {
        var _destruct__k2r9zo = where(this, q.dw_1);
        var l = _destruct__k2r9zo.t9();
        var k = _destruct__k2r9zo.u9();
        if (l >= 0) {
          q.gw_1 = lx(this, l);
          q.hw_1 = ly(this, k);
        }
      } else if (q.fw_1.equals(At_SLOT_getInstance())) {
        q.gw_1 = sx(this, q.sw_1);
        q.hw_1 = this.bj_1;
      }
    }
  };
  protoOf(Loom).uj = function (tape) {
    if (!(this.mj_1 === _get_cells__j1rckg(this))) {
      this.jy();
    }
    var tmp0_safe_receiver = lastOrNull_0(this.qi_1);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.sx_1;
    var busy = (tmp1_elvis_lhs == null ? this.hf_1 : tmp1_elvis_lhs) - this.hf_1;
    // Inline function 'kotlin.math.max' call
    var b = busy - 0.8;
    var pace = 0.05 / (1 + Math.max(0.0, b) * 0.7);
    var started = HashSet_init_$Create$();
    var i = 0;
    while (i < tape.qb_1) {
      var d = tape.pb_1;
      var q = d[i + 1 | 0] >= 0 ? this.mi_1.r1(d[i + 1 | 0]) : null;
      var b_0 = d[i + 2 | 0];
      var c = d[i + 3 | 0];
      switch (d[i]) {
        case 0:
          ensureNotNull(q).vw_1 = true;
          if (!(this.ji_1 == null))
            play$go(started, this, tape, q, i);
          else {
            var tmp0 = this.hf_1 + 0.24;
            // Inline function 'kotlin.math.max' call
            var b_1 = this.oi_1[b_0] + 0.05;
            var land = Math.max(tmp0, b_1);
            q.rx(b_0, this.hf_1, land);
            q.lx_1 = land;
            this.oi_1[b_0] = 1.0E9;
            this.gf_1.hy(Cue_SEND_getInstance(), q.gw_1, q.hw_1, q.jw_1);
          }

          break;
        case 1:
          if (!(this.ji_1 == null)) {
            if (!started.l1(ensureNotNull(q).dw_1)) {
              play$go(started, this, tape, q, i);
            }
            var at = q.mx_1 + way_0(this, c) / _get_speed__bb4a6u(this);
            this.ni_1[b_0] = at;
            plan(this, at, 1, q, b_0);
            q.lx_1 = at;
          } else {
            var under = b_0 - this.ki_1 | 0;
            var tmp0_0 = ensureNotNull(q).lx_1 + pace;
            var tmp;
            if (under >= 0) {
              // Inline function 'kotlin.let' call
              var it = this.ni_1[under];
              tmp = it < 1.0E9 ? it + 0.03 : 0.0;
            } else {
              tmp = 0.0;
            }
            // Inline function 'kotlin.math.max' call
            var b_2 = tmp;
            var at_0 = Math.max(tmp0_0, b_2);
            this.ni_1[b_0] = at_0;
            plan(this, at_0, 1, q, b_0);
            q.lx_1 = at_0;
          }

          break;
        case 2:
          plan(this, ensureNotNull(q).lx_1 + 0.001, 2, q);
          break;
        case 3:
          var at_1 = ensureNotNull(q).lx_1 + (this.ji_1 == null ? 0.1 : 0.03);
          plan(this, at_1, 3, q, 0, c);
          if (this.ji_1 == null) {
            this.oi_1[b_0] = at_1 + 0.12;
          }

          break;
        case 5:
          if (!started.l1(ensureNotNull(q).dw_1)) {
            play$go(started, this, tape, q, i);
          }

          var at_2 = q.mx_1 + _get_round__bsfapp(this) / _get_speed__bb4a6u(this);
          var tmp_0 = q;
          var tmp0_1 = at_2 + 0.24;
          // Inline function 'kotlin.math.max' call

          var b_3 = this.oi_1[b_0] + 0.05;
          tmp_0.lx_1 = Math.max(tmp0_1, b_3);
          plan(this, at_2, 5, q, b_0, VOID, q.lx_1);
          this.oi_1[b_0] = 1.0E9;
          break;
        case 4:
          var x = getValue(this.mi_1, b_0);
          var y = getValue(this.mi_1, c);
          var tmp0_2 = ensureNotNull(q).lx_1;
          var tmp0_3 = x.lx_1;
          // Inline function 'kotlin.math.max' call

          var b_4 = y.lx_1;
          // Inline function 'kotlin.math.max' call

          var b_5 = Math.max(tmp0_3, b_4);
          var at_3 = Math.max(tmp0_2, b_5) + 0.06;
          plan(this, at_3, 4, q, b_0, c);
          q.lx_1 = at_3 + 0.3;
          var _iterator__ex2g4s = listOf_0([x, y]).g();
          while (_iterator__ex2g4s.h()) {
            var z = _iterator__ex2g4s.i();
            if (slotOf(this, z) >= 0) {
              this.oi_1[slotOf(this, z)] = at_3 + 0.16;
            }
          }

          break;
      }
      i = i + 4 | 0;
    }
    if (!(this.hi_1.ob_1 === this.si_1)) {
      this.si_1 = this.hi_1.ob_1;
      var inductionVariable = 0;
      var last = this.hi_1.db_1.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var l = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = this.hi_1.cb_1[l];
          var last_0 = this.hi_1.db_1[l].length;
          if (inductionVariable_0 < last_0)
            do {
              var k = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var id = this.hi_1.db_1[l][k];
              var q_0 = getValue(this.mi_1, id);
              var x_0 = q_0.ew_1.ad_1;
              if (x_0 > 0 && (k - this.hi_1.cb_1[l] | 0) < this.hj_1) {
                if (x_0 === this.hi_1.ob_1) {
                  q_0.uw_1 = 1.0;
                  this.gf_1.hy(Cue_THAW_getInstance(), q_0.gw_1, q_0.hw_1);
                } else if (x_0 > this.hi_1.ob_1) {
                  this.gf_1.hy(Cue_ICE_STEP_getInstance(), q_0.gw_1, q_0.hw_1);
                }
              }
            }
             while (inductionVariable_0 < last_0);
        }
         while (inductionVariable <= last);
    }
  };
  protoOf(Loom).ml = function () {
    var tmp;
    if (this.qi_1.q()) {
      var tmp0 = this.mi_1.s1();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.q();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (element.fw_1.equals(At_FLY_getInstance()) || element.fw_1.equals(At_RIDE_getInstance())) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Loom).xj = function (id) {
    // Inline function 'kotlin.let' call
    var destruct = where(this, id);
    var l = destruct.t9();
    var k = destruct.u9();
    return l >= 0 && (0 <= k ? k < this.hj_1 : false);
  };
  protoOf(Loom).cn = function () {
    if (!(this.mj_1 === _get_cells__j1rckg(this))) {
      this.jy();
    }
    var _iterator__ex2g4s = this.mi_1.s1().g();
    while (_iterator__ex2g4s.h()) {
      var q = _iterator__ex2g4s.i();
      if (q.fw_1.equals(At_LANE_getInstance()))
        q.uw_1 = 1.0;
    }
  };
  protoOf(Loom).my = function (dt) {
    var inductionVariable = 0;
    var last = this.pi_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var l = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = this.pi_1[l];
        var tmp_0 = this.hi_1.cb_1[l];
        // Inline function 'kotlin.math.exp' call
        var x = -dt * 15;
        var tmp$ret$0 = Math.exp(x);
        this.pi_1[l] = mixed(tmp, tmp_0, 1 - tmp$ret$0);
      }
       while (inductionVariable <= last);
    var inductionVariable_0 = 0;
    var last_0 = this.hi_1.db_1.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var l_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = this.hi_1.cb_1[l_0];
        var last_1 = this.hi_1.db_1[l_0].length;
        if (inductionVariable_1 < last_1)
          $l$loop: do {
            var k = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var q = getValue(this.mi_1, this.hi_1.db_1[l_0][k]);
            if (!q.fw_1.equals(At_LANE_getInstance()))
              continue $l$loop;
            // Inline function 'kotlin.math.exp' call
            var x_0 = -dt * 15;
            var e = 1 - Math.exp(x_0);
            q.gw_1 = mixed(q.gw_1, lx(this, l_0), e);
            q.hw_1 = mixed(q.hw_1, ly(this, k - this.hi_1.cb_1[l_0] | 0), e);
            var tmp_1;
            if (k === this.hi_1.cb_1[l_0] && !q.vw_1) {
              // Inline function 'kotlin.math.abs' call
              var x_1 = q.hw_1 - ly(this, 0.0);
              tmp_1 = Math.abs(x_1) < this.fj_1 * 0.3;
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              q.vw_1 = true;
              q.uw_1 = 1.0;
              this.gf_1.hy(Cue_REVEAL_getInstance(), q.gw_1, q.hw_1, q.jw_1);
            }
          }
           while (inductionVariable_1 < last_1);
      }
       while (inductionVariable_0 <= last_0);
    $l$loop_0: while (true) {
      var tmp_2;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.qi_1.q()) {
        tmp_2 = this.qi_1.j(0).sx_1 <= this.hf_1;
      } else {
        tmp_2 = false;
      }
      if (!tmp_2) {
        break $l$loop_0;
      }
      var a = this.qi_1.o2(0);
      var q_0 = ensureNotNull(a.ux_1);
      switch (a.tx_1) {
        case 1:
          q_0.kw_1 = q_0.kw_1 - 1 | 0;
          var tmp_3 = q_0;
          // Inline function 'kotlin.math.max' call

          var a_0 = q_0.nw_1;
          tmp_3.nw_1 = Math.max(a_0, 1);
          var c = this.ii_1.zb_1[a.vx_1];
          if (this.hf_1 >= q_0.bx_1) {
            q_0.hx_1 = c;
            q_0.ix_1 = c;
          } else if (!(c === q_0.hx_1)) {
            q_0.ix_1 = q_0.hx_1;
            q_0.hx_1 = c;
            q_0.jx_1 = this.hf_1;
          }

          var _unary__edvuaz = q_0.dx_1;
          q_0.dx_1 = _unary__edvuaz + 1 | 0;
          q_0.cx_1[_unary__edvuaz & 15] = a.vx_1;
          q_0.ex_1 = this.hf_1;
          q_0.xw_1 = cx(this, a.vx_1) + swing(this, a.vx_1);
          q_0.yw_1 = cy(this, a.vx_1);
          q_0.bx_1 = this.hf_1 + _get_hold__d7qa98(this);
          if (this.ji_1 == null)
            this.oj_1 = this.oj_1 + coerceIn_0((q_0.gw_1 - q_0.xw_1) / (this.ki_1 * this.wi_1), -1.0, 1.0) * 0.3;
          this.gf_1.ny(Cue_PULL_getInstance(), q_0.xw_1, q_0.yw_1, q_0.jw_1, 1 - q_0.kw_1 / q_0.nw_1);
          break;
        case 2:
          stripe(this, q_0.jw_1);
          q_0.jw_1 = q_0.lw_1;
          q_0.kw_1 = q_0.mw_1;
          q_0.lw_1 = -1;
          q_0.mw_1 = 0;
          q_0.uw_1 = 0.7;
          break;
        case 3:
          stripe(this, a.wx_1);
          q_0.ox_1 = this.hf_1;
          q_0.uw_1 = 1.0;
          q_0.kw_1 = 0;
          this.gf_1.hy(Cue_DONE_getInstance(), q_0.gw_1, q_0.hw_1, a.wx_1);
          break;
        case 5:
          var tmp_4 = this.hf_1;
          var tmp0 = this.hf_1 + 0.24;
          // Inline function 'kotlin.math.max' call

          var b = a.xx_1;
          var tmp$ret$5 = Math.max(tmp0, b);
          q_0.rx(a.vx_1, tmp_4, tmp$ret$5);
          this.gf_1.hy(Cue_PARK_getInstance(), q_0.gw_1, q_0.hw_1, q_0.jw_1);
          break;
        case 4:
          var x_2 = getValue(this.mi_1, a.vx_1);
          var y = getValue(this.mi_1, a.wx_1);
          q_0.kw_1 = q_0.kw_1 + (x_2.kw_1 + y.kw_1 | 0) | 0;
          q_0.nw_1 = q_0.nw_1 + (x_2.nw_1 + y.nw_1 | 0) | 0;
          q_0.uw_1 = 1.0;
          var _iterator__ex2g4s = listOf_0([x_2, y]).g();
          while (_iterator__ex2g4s.h()) {
            var z = _iterator__ex2g4s.i();
            z.rx(z.sw_1, this.hf_1, this.hf_1 + 0.22);
            z.px_1 = q_0;
            z.sw_1 = -1;
          }

          this.gf_1.hy(Cue_TWIST_getInstance(), q_0.gw_1, q_0.hw_1, q_0.jw_1);
          break;
      }
    }
    if (this.ji_1 == null) {
      this.oj_1 = this.oj_1 + (-60.0 * this.nj_1 - 6.0 * this.oj_1) * dt;
      this.nj_1 = coerceIn_0(this.nj_1 + this.oj_1 * dt, -0.12, 0.12);
    }
    var _iterator__ex2g4s_0 = this.mi_1.s1().g();
    while (_iterator__ex2g4s_0.h()) {
      var q_1 = _iterator__ex2g4s_0.i();
      q_1.gx_1 = 1.0E9;
    }
    var inductionVariable_2 = 0;
    var last_2 = this.qi_1.k() - 1 | 0;
    if (inductionVariable_2 <= last_2)
      do {
        var k_0 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var a_1 = this.qi_1.j(k_0);
        var q_2 = a_1.ux_1;
        if (a_1.tx_1 === 1 && !(q_2 == null) && q_2.gx_1 === 1.0E9) {
          q_2.fx_1 = a_1.vx_1;
          q_2.gx_1 = a_1.sx_1;
        }
      }
       while (inductionVariable_2 <= last_2);
    var _iterator__ex2g4s_1 = this.mi_1.s1().g();
    while (_iterator__ex2g4s_1.h()) {
      var q_3 = _iterator__ex2g4s_1.i();
      if (this.hf_1 < q_3.bx_1 && q_3.gx_1 > q_3.bx_1 && q_3.gx_1 - q_3.bx_1 < 0.06)
        q_3.bx_1 = q_3.gx_1 + 0.05;
    }
    var _iterator__ex2g4s_2 = this.mi_1.s1().g();
    while (_iterator__ex2g4s_2.h()) {
      var q_4 = _iterator__ex2g4s_2.i();
      var tmp_5 = q_4;
      // Inline function 'kotlin.math.max' call
      var b_0 = q_4.uw_1 - dt * 3.2;
      tmp_5.uw_1 = Math.max(0.0, b_0);
      var pull = this.hf_1 < q_4.bx_1;
      if (pull) {
        q_4.tw_1 = q_4.tw_1 + dt * 7;
      }
      switch (q_4.fw_1.v1_1) {
        case 1:
          var tmp_6 = this.hf_1 - q_4.qw_1;
          // Inline function 'kotlin.math.max' call

          var b_1 = q_4.rw_1 - q_4.qw_1;
          var tmp$ret$7 = Math.max(0.01, b_1);
          var k_1 = coerceIn_0(tmp_6 / tmp$ret$7, 0.0, 1.0);
          var e_0 = ease(k_1);
          var into = q_4.px_1;
          var tx;
          var ty;
          if (!(into == null)) {
            tx = into.gw_1;
            ty = into.hw_1;
          } else if (q_4.sw_1 >= 0) {
            tx = sx(this, q_4.sw_1);
            ty = this.bj_1;
          } else {
            ride_0(this, 0.0);
            tx = this.sj_1[0];
            ty = this.sj_1[1];
          }

          q_4.gw_1 = mixed(q_4.ow_1, tx, e_0);
          var tmp_7 = q_4;
          var tmp_8 = mixed(q_4.pw_1, ty, e_0);
          // Inline function 'kotlin.math.sin' call

          var x_3 = k_1 * 3.141592653589793;
          tmp_7.hw_1 = tmp_8 - Math.sin(x_3) * this.fj_1 * 0.3;
          if (k_1 >= 1.0) {
            if (!(into == null))
              q_4.fw_1 = At_GONE_getInstance();
            else if (q_4.sw_1 >= 0) {
              q_4.fw_1 = At_SLOT_getInstance();
              var tmp_9 = q_4;
              // Inline function 'kotlin.math.max' call
              var a_2 = q_4.uw_1;
              tmp_9.uw_1 = Math.max(a_2, 0.5);
            } else
              q_4.fw_1 = At_RIDE_getInstance();
          }

          break;
        case 3:
          var u = (this.hf_1 - q_4.mx_1) * _get_speed__bb4a6u(this);
          ride_0(this, coerceAtMost_0(u, _get_round__bsfapp(this)));
          q_4.gw_1 = this.sj_1[0];
          q_4.hw_1 = this.sj_1[1];
          q_4.tw_1 = q_4.tw_1 + dt * 0.6;
          break;
        case 2:
          q_4.gw_1 = sx(this, q_4.sw_1);
          q_4.hw_1 = this.bj_1;
          break;
        default:
          break;
      }
      if (q_4.ox_1 >= 0 && this.hf_1 > q_4.ox_1 + 0.22)
        q_4.fw_1 = At_GONE_getInstance();
      var near = q_4.gx_1 - this.hf_1 < 0.06;
      var live = (pull || near) && !q_4.fw_1.equals(At_GONE_getInstance()) && !q_4.fw_1.equals(At_LANE_getInstance());
      if (live) {
        foot(this, near || !pull ? q_4.fx_1 : q_4.cx_1[(q_4.dx_1 - 1 | 0) & 15], q_4);
        var tmp_10;
        if (q_4.kx_1) {
          // Inline function 'kotlin.math.exp' call
          var x_4 = -dt * 50;
          tmp_10 = 1 - Math.exp(x_4);
        } else {
          tmp_10 = 1.0;
        }
        var e_1 = tmp_10;
        q_4.zw_1 = mixed(q_4.zw_1, this.pj_1[0], e_1);
        q_4.ax_1 = mixed(q_4.ax_1, this.pj_1[1], e_1);
      }
      q_4.kx_1 = live;
    }
  };
  protoOf(Loom).vm = function (x, y) {
    var m = this.fj_1 * 0.56;
    if (this.lf_1) {
      var inductionVariable = 0;
      var last = this.hi_1.db_1.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var l = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = this.hi_1.cb_1[l];
          var last_0 = this.hi_1.db_1[l].length;
          if (inductionVariable_0 < last_0)
            do {
              var k = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var q = getValue(this.mi_1, this.hi_1.db_1[l][k]);
              var tmp;
              var tmp_0;
              if ((k - this.hi_1.cb_1[l] | 0) < this.hj_1) {
                // Inline function 'kotlin.math.abs' call
                var x_0 = x - q.gw_1;
                tmp_0 = Math.abs(x_0) < this.cj_1 / 2;
              } else {
                tmp_0 = false;
              }
              if (tmp_0) {
                // Inline function 'kotlin.math.abs' call
                var x_1 = y - q.hw_1;
                tmp = Math.abs(x_1) < this.gj_1 / 2;
              } else {
                tmp = false;
              }
              if (tmp)
                return q.dw_1;
            }
             while (inductionVariable_0 < last_0);
        }
         while (inductionVariable <= last);
      return -1;
    }
    var tmp_1;
    var tmp_2;
    if (!this.hi_1.hb_1) {
      // Inline function 'kotlin.math.abs' call
      var x_2 = x - sx(this, this.hi_1.gb_1);
      tmp_2 = Math.abs(x_2) < this.zi_1 / 2;
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      // Inline function 'kotlin.math.abs' call
      var x_3 = y - this.bj_1;
      tmp_1 = Math.abs(x_3) < this.zi_1 * 0.55;
    } else {
      tmp_1 = false;
    }
    if (tmp_1)
      return -2;
    if (!(this.ji_1 == null)) {
      var inductionVariable_1 = 0;
      var last_1 = this.hi_1.gb_1;
      if (inductionVariable_1 < last_1)
        do {
          var i = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var tmp_3;
          var tmp_4;
          if (this.hi_1.ib_1[i] >= 0 && getValue(this.mi_1, this.hi_1.ib_1[i]).fw_1.equals(At_SLOT_getInstance())) {
            // Inline function 'kotlin.math.abs' call
            var x_4 = x - sx(this, i);
            tmp_4 = Math.abs(x_4) < this.zi_1 / 2;
          } else {
            tmp_4 = false;
          }
          if (tmp_4) {
            // Inline function 'kotlin.math.abs' call
            var x_5 = y - this.bj_1;
            tmp_3 = Math.abs(x_5) < this.zi_1 * 0.55;
          } else {
            tmp_3 = false;
          }
          if (tmp_3)
            return this.hi_1.cb_1.length + i | 0;
        }
         while (inductionVariable_1 < last_1);
    }
    if (y > this.ej_1 - m * 0.3 && y < this.lj_1) {
      var inductionVariable_2 = 0;
      var last_2 = this.hi_1.cb_1.length - 1 | 0;
      if (inductionVariable_2 <= last_2)
        do {
          var l_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var tmp_5;
          if (this.hi_1.oc(l_0) >= 0) {
            // Inline function 'kotlin.math.abs' call
            var x_6 = x - lx(this, l_0);
            tmp_5 = Math.abs(x_6) < this.cj_1 / 2;
          } else {
            tmp_5 = false;
          }
          if (tmp_5)
            return l_0;
        }
         while (inductionVariable_2 <= last_2);
    }
    return -1;
  };
  protoOf(Loom).sh = function (piece) {
    this.ti_1 = this.hf_1;
    this.ui_1 = piece;
    if (this.lf_1)
      return Note_FULL_getInstance();
    if (piece >= this.hi_1.cb_1.length)
      return Note_WAIT_getInstance();
    var id = this.hi_1.oc(piece);
    return id < 0 ? Note_NONE_getInstance() : this.hi_1.ed(id) > 0 ? Note_FROZEN_getInstance() : !this.hi_1.lc(piece) ? Note_TIED_getInstance() : Note_FULL_getInstance();
  };
  protoOf(Loom).ed = function (lane) {
    // Inline function 'kotlin.let' call
    var it = this.hi_1.oc(lane);
    return it < 0 ? 0 : this.hi_1.ed(it);
  };
  protoOf(Loom).zv = function (move, out) {
    if (move >= this.hi_1.cb_1.length) {
      out[0] = sx(this, move - this.hi_1.cb_1.length | 0);
      out[1] = this.bj_1;
    } else {
      out[0] = lx(this, move);
      out[1] = ly(this, 0.0);
    }
    out[2] = this.fj_1;
  };
  protoOf(Loom).yv = function (p) {
    var cw = this.ki_1 * this.wi_1 / 2;
    var ch = this.li_1 * this.wi_1 / 2;
    var mx = this.xi_1 + cw;
    var my = this.yi_1 - ch;
    shift(this);
    if (!(this.ji_1 == null)) {
      var o = this.ij_1 + this.jj_1 * 0.5;
      p.ju(mx, my + this.wi_1 * 0.5, cw + o, ch + o, o, this.wi_1 * 1.2, 0.35);
      p.iu(mx, my, cw + o, ch + o, o, 5915008, 1.0, this.wi_1 * 0.16, 15325439, 0.08);
      var n = numberToInt(_get_round__bsfapp(this) / 3.2);
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          ride_0(this, (i + this.hf_1 * 1.4 % 1.0) * _get_round__bsfapp(this) / n);
          p.iu(this.sj_1[0], this.sj_1[1], this.jj_1 * 0.07, this.jj_1 * 0.07, this.jj_1 * 0.07, 13217518, 0.55);
        }
         while (inductionVariable < n);
      var tmp = cw + this.wi_1 * 0.3;
      var tmp_0 = ch + this.wi_1 * 0.3;
      var tmp_1 = this.wi_1 * 0.6;
      // Inline function 'kotlin.math.max' call
      var b = this.wi_1 * 0.8;
      var tmp$ret$0 = Math.max(5.0, b);
      p.xu(mx, my, tmp, tmp_0, tmp_1, tmp$ret$0, 16774886);
    } else {
      p.ju(mx, my + this.wi_1 * 0.4, cw + this.wi_1 * 0.7, ch + this.wi_1 * 0.6, this.wi_1, this.wi_1, 0.3);
      var tmp_2 = cw + this.wi_1 * 0.7;
      var tmp_3 = ch + this.wi_1 * 0.7;
      var tmp_4 = this.wi_1 * 0.8;
      // Inline function 'kotlin.math.max' call
      var b_0 = this.wi_1 * 0.8;
      var tmp$ret$1 = Math.max(5.0, b_0);
      p.xu(mx, my, tmp_2, tmp_3, tmp_4, tmp$ret$1, 16774886);
      var c = 0;
      while (c < this.ki_1) {
        var tmp0 = until(0, this.li_1);
        var tmp$ret$2;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var inductionVariable_0 = tmp0.v_1;
          var last = tmp0.w_1;
          if (inductionVariable_0 <= last)
            do {
              var element = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var it = element;
              if (hung(this, imul(it, this.ki_1) + c | 0)) {
                tmp$ret$2 = element;
                break $l$block;
              }
            }
             while (!(element === last));
          tmp$ret$2 = null;
        }
        var tmp0_elvis_lhs = tmp$ret$2;
        var low = tmp0_elvis_lhs == null ? this.li_1 : tmp0_elvis_lhs;
        var from = c;
        $l$loop: while (true) {
          var tmp_5;
          if (c < this.ki_1) {
            var tmp0_0 = until(0, this.li_1);
            var tmp$ret$4;
            $l$block_0: {
              // Inline function 'kotlin.collections.firstOrNull' call
              var inductionVariable_1 = tmp0_0.v_1;
              var last_0 = tmp0_0.w_1;
              if (inductionVariable_1 <= last_0)
                do {
                  var element_0 = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  var it_0 = element_0;
                  if (hung(this, imul(it_0, this.ki_1) + c | 0)) {
                    tmp$ret$4 = element_0;
                    break $l$block_0;
                  }
                }
                 while (!(element_0 === last_0));
              tmp$ret$4 = null;
            }
            var tmp1_elvis_lhs = tmp$ret$4;
            tmp_5 = (tmp1_elvis_lhs == null ? this.li_1 : tmp1_elvis_lhs) === low;
          } else {
            tmp_5 = false;
          }
          if (!tmp_5) {
            break $l$loop;
          }
          c = c + 1 | 0;
        }
        if (low < this.li_1) {
          var y1 = this.yi_1 - low * this.wi_1;
          var y0 = this.yi_1 - this.li_1 * this.wi_1 - this.wi_1 * 0.3;
          p.ju(this.xi_1 + (from + c | 0) * this.wi_1 / 2, (y0 + y1) / 2 + this.wi_1 * 0.2, (c - from | 0) * this.wi_1 / 2, (y1 - y0) / 2, this.wi_1 * 0.3, this.wi_1 * 0.4, 0.26);
        }
      }
    }
    var _iterator__ex2g4s = listOf_0([true, false]).g();
    while (_iterator__ex2g4s.h()) {
      var back = _iterator__ex2g4s.i();
      var inductionVariable_2 = 0;
      var last_1 = this.ni_1.length - 1 | 0;
      if (inductionVariable_2 <= last_1)
        do {
          var i_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          if (this.ii_1.zb_1[i_0] >= 0 && hung(this, i_0)) {
            var tmp_6 = cx(this, i_0) + this.qj_1[i_0];
            var tmp_7 = cy(this, i_0) + this.rj_1[i_0];
            var tmp_8 = this.wi_1 / 2;
            var tmp_9 = this.wi_1 / 2;
            var tmp_10 = get_PALETTE()[this.ii_1.zb_1[i_0]];
            // Inline function 'kotlin.math.sin' call
            var x = (i_0 % this.ki_1 | 0) * 0.8 + this.hf_1 * 0.5;
            var tmp$ret$6 = Math.sin(x);
            p.ku(tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, 1 + 0.05 * tmp$ret$6, 1.0, back, imul(i_0, 7) + imul(i_0 / this.ki_1 | 0, 3) | 0);
          }
        }
         while (inductionVariable_2 <= last_1);
    }
    if (this.jf_1) {
      var inductionVariable_3 = 0;
      var last_2 = this.ni_1.length - 1 | 0;
      if (inductionVariable_3 <= last_2)
        do {
          var i_1 = inductionVariable_3;
          inductionVariable_3 = inductionVariable_3 + 1 | 0;
          if (this.ii_1.zb_1[i_1] >= 0 && hung(this, i_1)) {
            p.av(15 + this.ii_1.zb_1[i_1] | 0, cx(this, i_1) + this.qj_1[i_1], cy(this, i_1) + this.rj_1[i_1], this.wi_1 * 0.46, 16777215, 0.9, 0.7);
          }
        }
         while (inductionVariable_3 <= last_2);
    }
    if (this.ji_1 == null) {
      var ry = this.yi_1 - this.li_1 * this.wi_1 - this.wi_1 * 0.32;
      p.ju(mx, ry + this.wi_1 * 0.3, cw + this.wi_1 * 1.1, this.wi_1 * 0.2, this.wi_1 * 0.2, this.wi_1 * 0.3, 0.3);
      p.ru(mx, ry, cw + this.wi_1 * 1.2, this.wi_1 * 0.3, this.wi_1 * 0.3, 14723176);
      // Inline function 'kotlin.intArrayOf' call
      var indexedObject = new Int32Array([-1, 1]);
      var inductionVariable_4 = 0;
      var last_3 = indexedObject.length;
      while (inductionVariable_4 < last_3) {
        var d = indexedObject[inductionVariable_4];
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        this.oy(p, mx + d * (cw + this.wi_1 * 1.25), ry, this.wi_1 * 0.52, d < 0 ? 0 : 4);
      }
      var inductionVariable_5 = 0;
      var last_4 = this.ki_1;
      if (inductionVariable_5 < last_4)
        do {
          var c_0 = inductionVariable_5;
          inductionVariable_5 = inductionVariable_5 + 1 | 0;
          var i_2 = imul(this.li_1 - 1 | 0, this.ki_1) + c_0 | 0;
          if (this.ii_1.zb_1[i_2] >= 0 && hung(this, i_2)) {
            p.pu(cx(this, i_2) + this.wi_1 * 0.12, ry - this.wi_1 * 0.2, cx(this, i_2) - this.wi_1 * 0.12, ry + this.wi_1 * 0.3, this.wi_1 * 0.2, 0.0, get_PALETTE()[this.ii_1.zb_1[i_2]]);
          }
        }
         while (inductionVariable_5 < last_4);
    }
    var x0 = sx(this, 0) - this.zi_1 * 0.52;
    var x1 = sx(this, _get_cells__j1rckg(this) - 1 | 0) + this.zi_1 * 0.52;
    p.ju((x0 + x1) / 2, this.bj_1 + this.zi_1 * 0.1, (x1 - x0) / 2, this.zi_1 * 0.6, this.zi_1 * 0.2, this.zi_1 * 0.14, 0.28);
    p.ru((x0 + x1) / 2, this.bj_1 + this.zi_1 * 0.06, (x1 - x0) / 2, this.zi_1 * 0.68, this.zi_1 * 0.2, 14129762);
    var inductionVariable_6 = 0;
    var last_5 = _get_cells__j1rckg(this);
    if (inductionVariable_6 < last_5)
      do {
        var i_3 = inductionVariable_6;
        inductionVariable_6 = inductionVariable_6 + 1 | 0;
        if (i_3 < this.hi_1.gb_1) {
          p.iu(sx(this, i_3), this.bj_1 - this.zi_1 * 0.02, this.zi_1 * 0.45, this.zi_1 * 0.46, this.zi_1 * 0.15, 9329466, 0.75, this.zi_1 * 0.03, 7226153, -0.12);
        } else {
          this.py(p, sx(this, i_3), this.bj_1 - this.zi_1 * 0.02, this.zi_1 * 0.98);
        }
      }
       while (inductionVariable_6 < last_5);
    this.qy(p, x0 + this.zi_1 * 0.1, x1 - this.zi_1 * 0.1, this.kj_1, this.zi_1 * 0.15);
    var inductionVariable_7 = 0;
    var last_6 = this.hi_1.cb_1.length - 1 | 0;
    if (inductionVariable_7 <= last_6)
      do {
        var l = inductionVariable_7;
        inductionVariable_7 = inductionVariable_7 + 1 | 0;
        var tmp0_1 = this.lj_1;
        // Inline function 'kotlin.math.min' call
        var b_1 = ly(this, this.hj_1 - 0.4);
        var hh = (Math.min(tmp0_1, b_1) - this.ej_1) / 2 + this.fj_1 * 0.04;
        p.wu(lx(this, l), this.ej_1 + hh, this.cj_1 * 0.46, hh, this.cj_1 * 0.16, this.cj_1 * 0.1, 10256326, 0.5);
      }
       while (inductionVariable_7 <= last_6);
    var ties = HashMap_init_$Create$();
    var inductionVariable_8 = 0;
    var last_7 = this.hi_1.db_1.length - 1 | 0;
    if (inductionVariable_8 <= last_7)
      do {
        var l_0 = inductionVariable_8;
        inductionVariable_8 = inductionVariable_8 + 1 | 0;
        var tmp0_2 = this.hi_1.db_1[l_0].length - 1 | 0;
        // Inline function 'kotlin.math.min' call
        var b_2 = this.hi_1.cb_1[l_0] + this.hj_1 | 0;
        var inductionVariable_9 = Math.min(tmp0_2, b_2);
        var last_8 = this.hi_1.cb_1[l_0];
        if (last_8 <= inductionVariable_9)
          $l$loop_1: do {
            var k = inductionVariable_9;
            inductionVariable_9 = inductionVariable_9 + -1 | 0;
            var id = this.hi_1.db_1[l_0][k];
            var q = getValue(this.mi_1, id);
            if (!q.fw_1.equals(At_LANE_getInstance()))
              continue $l$loop_1;
            var deep = k - this.hi_1.cb_1[l_0] | 0;
            var fade = coerceIn_0(this.hj_1 + 0.0 - (q.hw_1 - ly(this, 0.0)) / this.gj_1, 0.0, 1.0);
            if (fade <= 0.0)
              continue $l$loop_1;
            var tmp_11;
            if (this.ui_1 === (this.lf_1 ? id : l_0) && (this.lf_1 || deep === 0)) {
              // Inline function 'kotlin.math.max' call
              var b_3 = 0.35 - this.hf_1 + this.ti_1;
              var tmp_12 = Math.max(0.0, b_3);
              // Inline function 'kotlin.math.sin' call
              var x_0 = this.hf_1 * 60;
              tmp_11 = tmp_12 * Math.sin(x_0) * this.fj_1 * 0.22;
            } else {
              tmp_11 = 0.0;
            }
            var shake = tmp_11;
            reel(this, p, q, q.gw_1 + shake, q.hw_1, this.fj_1 * (deep === 0 ? 1.0 : 0.92) * (1 + 0.12 * q.uw_1), this.lf_1 ? 1.0 : deep === 0 ? 1.0 : 0.8, fade, this.hi_1.ed(id));
            var tmp_13;
            if (this.lf_1) {
              var tmp2_safe_receiver = this.mf_1;
              tmp_13 = !((tmp2_safe_receiver == null ? null : tmp2_safe_receiver.l1(id)) === false);
            } else {
              tmp_13 = false;
            }
            if (tmp_13) {
              var tmp_14 = q.gw_1;
              var tmp_15 = q.hw_1;
              var tmp_16 = this.fj_1 * 0.42;
              var tmp_17 = this.fj_1 * 0.42;
              var tmp_18 = this.fj_1 * 0.2;
              var tmp_19 = this.fj_1 * 0.06;
              // Inline function 'kotlin.math.sin' call
              var x_1 = this.hf_1 * 5 + deep;
              var tmp$ret$12 = Math.sin(x_1);
              p.tu(tmp_14, tmp_15, tmp_16, tmp_17, tmp_18, tmp_19, 16774056, 0.4 + 0.3 * tmp$ret$12);
            }
            var t = this.hi_1.fd(id);
            if (t > 0) {
              var o_0 = ties.r1(t);
              if (o_0 == null) {
                // Inline function 'kotlin.collections.set' call
                ties.n3(t, q);
              } else {
                cord(this, p, o_0, q, fade);
              }
            }
          }
           while (!(k === last_8));
      }
       while (inductionVariable_8 <= last_7);
    var tmp0_3 = this.hi_1.db_1;
    var tmp$ret$14;
    $l$block_1: {
      // Inline function 'kotlin.collections.any' call
      var inductionVariable_10 = 0;
      var last_9 = tmp0_3.length;
      while (inductionVariable_10 < last_9) {
        var element_1 = tmp0_3[inductionVariable_10];
        inductionVariable_10 = inductionVariable_10 + 1 | 0;
        if ((element_1.length - this.hi_1.cb_1[indexOf(this.hi_1.db_1, element_1)] | 0) > this.hj_1) {
          tmp$ret$14 = true;
          break $l$block_1;
        }
      }
      tmp$ret$14 = false;
    }
    if (tmp$ret$14) {
      var inductionVariable_11 = 0;
      var last_10 = this.hi_1.db_1.length - 1 | 0;
      if (inductionVariable_11 <= last_10)
        do {
          var l_1 = inductionVariable_11;
          inductionVariable_11 = inductionVariable_11 + 1 | 0;
          var more = (this.hi_1.db_1[l_1].length - this.hi_1.cb_1[l_1] | 0) - this.hj_1 | 0;
          if (more > 0) {
            var tmp_20 = '+' + more;
            var tmp_21 = lx(this, l_1);
            var tmp0_4 = this.lj_1 - this.fj_1 * 0.16;
            // Inline function 'kotlin.math.min' call
            var b_4 = ly(this, this.hj_1 - 0.4) + this.fj_1 * 0.26;
            var tmp$ret$16 = Math.min(tmp0_4, b_4);
            p.ev(tmp_20, tmp_21, tmp$ret$16, this.fj_1 * 0.2, 16777215, 0.9);
          }
        }
         while (inductionVariable_11 <= last_10);
    }
    var _iterator__ex2g4s_0 = this.mi_1.s1().g();
    while (_iterator__ex2g4s_0.h()) {
      var q_0 = _iterator__ex2g4s_0.i();
      if (q_0.kx_1) {
        thread(this, p, q_0);
      }
    }
    var _iterator__ex2g4s_1 = this.mi_1.s1().g();
    while (_iterator__ex2g4s_1.h()) {
      var q_1 = _iterator__ex2g4s_1.i();
      if (q_1.fw_1.equals(At_SLOT_getInstance()) || q_1.fw_1.equals(At_FLY_getInstance()) || q_1.fw_1.equals(At_RIDE_getInstance())) {
        var out = q_1.ox_1 >= 0 ? 1 - coerceIn_0((this.hf_1 - q_1.ox_1) / 0.22, 0.0, 1.0) : 1.0;
        var tmp_22;
        if (q_1.fw_1.equals(At_RIDE_getInstance()) || (q_1.fw_1.equals(At_FLY_getInstance()) && q_1.sw_1 < 0 && q_1.px_1 == null)) {
          var tmp_23 = this.fj_1;
          var tmp_24 = this.jj_1;
          var tmp_25;
          if (q_1.fw_1.equals(At_RIDE_getInstance())) {
            tmp_25 = 1.0;
          } else {
            var tmp_26 = this.hf_1 - q_1.qw_1;
            // Inline function 'kotlin.math.max' call
            var b_5 = q_1.rw_1 - q_1.qw_1;
            var tmp$ret$17 = Math.max(0.01, b_5);
            tmp_25 = coerceIn_0(tmp_26 / tmp$ret$17, 0.0, 1.0);
          }
          tmp_22 = mixed(tmp_23, tmp_24, tmp_25);
        } else if (q_1.fw_1.equals(At_FLY_getInstance()) && !(this.ji_1 == null) && q_1.px_1 == null) {
          var tmp_27 = this.jj_1;
          var tmp0_5 = this.fj_1;
          // Inline function 'kotlin.math.min' call
          var b_6 = this.zi_1 * 0.94;
          var tmp_28 = Math.min(tmp0_5, b_6);
          var tmp_29 = this.hf_1 - q_1.qw_1;
          // Inline function 'kotlin.math.max' call
          var b_7 = q_1.rw_1 - q_1.qw_1;
          var tmp$ret$19 = Math.max(0.01, b_7);
          tmp_22 = mixed(tmp_27, tmp_28, coerceIn_0(tmp_29 / tmp$ret$19, 0.0, 1.0));
        } else {
          var tmp0_6 = this.fj_1;
          // Inline function 'kotlin.math.min' call
          var b_8 = this.zi_1 * 0.94;
          tmp_22 = Math.min(tmp0_6, b_8);
        }
        var z = tmp_22;
        if (!(this.ji_1 == null) && !this.lf_1 && q_1.fw_1.equals(At_SLOT_getInstance()) && q_1.ox_1 < 0 && this.ji_1.gc(q_1.jw_1)) {
          var tmp_30 = q_1.gw_1;
          var tmp_31 = q_1.hw_1;
          var tmp_32 = this.zi_1 * 0.43;
          var tmp_33 = this.zi_1 * 0.43;
          var tmp_34 = this.zi_1 * 0.16;
          var tmp_35 = this.zi_1 * 0.09;
          // Inline function 'kotlin.math.sin' call
          var x_2 = this.hf_1 * 3.4;
          var tmp$ret$21 = Math.sin(x_2);
          p.tu(tmp_30, tmp_31, tmp_32, tmp_33, tmp_34, tmp_35, 16774056, 0.6 + 0.3 * tmp$ret$21);
        }
        reel(this, p, q_1, q_1.gw_1, q_1.hw_1, z * (1 + 0.16 * q_1.uw_1) * (0.5 + 0.5 * out), 1.0, out, 0);
      }
    }
  };
  var static_init_called_4;
  function static_init_4() {
    if (static_init_called_4)
      return Unit_instance;
    static_init_called_4 = true;
    At_TABLE_instance = new At_0('TABLE', 0);
    At_FLY_instance_0 = new At_0('FLY', 1);
    At_PEG_instance = new At_0('PEG', 2);
    At_GONE_instance_0 = new At_0('GONE', 3);
  }
  var At_TABLE_instance;
  var At_FLY_instance_0;
  var At_PEG_instance;
  var At_GONE_instance_0;
  function At_0(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Yarn() {
    this.sy_1 = At_TABLE_getInstance();
    this.ty_1 = 0.0;
    this.uy_1 = 0.0;
    this.vy_1 = -1;
    this.wy_1 = -1;
    this.xy_1 = 0.0;
    this.yy_1 = 0.0;
    this.zy_1 = false;
    this.az_1 = true;
    this.bz_1 = 0.0;
    this.cz_1 = 0;
  }
  function Basket() {
    this.dz_1 = -1;
    this.ez_1 = 0;
    this.fz_1 = 0.0;
    this.gz_1 = 0.0;
    this.hz_1 = 0.0;
    this.iz_1 = -9.0;
  }
  function Act_0(at, kind, a, b, c) {
    this.jz_1 = at;
    this.kz_1 = kind;
    this.lz_1 = a;
    this.mz_1 = b;
    this.nz_1 = c;
  }
  function px($this, i) {
    return $this.s10_1 + i * $this.r10_1;
  }
  function bxOf($this, o) {
    return $this.u10_1 + o * $this.w10_1 * 1.06;
  }
  function plan_0($this, at, kind, a, b, c) {
    var i = $this.i10_1.k();
    while (i > 0 && $this.i10_1.j(i - 1 | 0).jz_1 > at) {
      i = i - 1 | 0;
    }
    $this.i10_1.b3(i, new Act_0(at, kind, a, b, c));
  }
  function mid($this, i) {
    var q = $this.d10_1.j(i);
    $this.z10_1[0] = $this.p10_1 + q[22] * $this.o10_1;
    $this.z10_1[1] = $this.q10_1 + q[23] * $this.o10_1;
  }
  function fly($this, p, i, tx, ty, s, c) {
    var q = $this.d10_1.j(i);
    var tmp0 = $this.p10_1 + q[0] * $this.o10_1 - tx;
    // Inline function 'kotlin.math.hypot' call
    var y = $this.q10_1 + q[1] * $this.o10_1 - ty;
    var tmp = hypot(tmp0, y);
    var tmp0_0 = $this.p10_1 + q[44] * $this.o10_1 - tx;
    // Inline function 'kotlin.math.hypot' call
    var y_0 = $this.q10_1 + q[45] * $this.o10_1 - ty;
    var far = tmp > hypot(tmp0_0, y_0);
    var R = 2.7 * $this.o10_1;
    var lx = 0.0;
    var ly = 0.0;
    var inductionVariable = 0;
    if (inductionVariable <= 22)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var n = far ? 22 - j | 0 : j;
        var e = ease(s * 1.7 - j * 0.7 / 22);
        var a = j * 0.95 + s * 7;
        var o = $this.r10_1 * (0.3 - 0.22 * j / 22);
        var tmp_0 = $this.p10_1 + q[imul(2, n)] * $this.o10_1;
        // Inline function 'kotlin.math.cos' call
        var tmp$ret$2 = Math.cos(a);
        var x = mixed(tmp_0, tx + tmp$ret$2 * o, e);
        var tmp_1 = $this.q10_1 + q[imul(2, n) + 1 | 0] * $this.o10_1;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        var tmp_2 = mixed(tmp_1, ty + tmp$ret$3 * o, e);
        // Inline function 'kotlin.math.sin' call
        var x_0 = e * 3.141592653589793;
        var y_1 = tmp_2 - Math.sin(x_0) * $this.o10_1 * 6;
        if (j > 0) {
          p.ou(lx, ly, x, y_1, R * 1.12, 0.0, shade(get_PALETTE()[c], 0.5), 1.0, 1.0, true);
          p.pu(lx, ly, x, y_1, R * (1 - 0.2 * e), j * R * 2, get_PALETTE()[c]);
        }
        lx = x;
        ly = y_1;
      }
       while (inductionVariable <= 22);
  }
  function strand($this, p, q, dx, dy, r, rgb, light, warn) {
    var inductionVariable = 0;
    if (inductionVariable < 22)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        p.ou(dx + q[imul(2, j)] * $this.o10_1, dy + q[imul(2, j) + 1 | 0] * $this.o10_1 + r * 0.35, dx + q[imul(2, j) + 2 | 0] * $this.o10_1, dy + q[imul(2, j) + 3 | 0] * $this.o10_1 + r * 0.35, r * 1.12, 0.0, 3809608, 1.0, 0.28, true);
      }
       while (inductionVariable < 22);
    var edge = warn ? 16774056 : shade(rgb, 0.5);
    var w = warn ? 1.34 : 1.14;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 22)
      do {
        var j_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        p.ou(dx + q[imul(2, j_0)] * $this.o10_1, dy + q[imul(2, j_0) + 1 | 0] * $this.o10_1, dx + q[imul(2, j_0) + 2 | 0] * $this.o10_1, dy + q[imul(2, j_0) + 3 | 0] * $this.o10_1, r * w, 0.0, edge, 1.0, 1.0, true);
      }
       while (inductionVariable_0 < 22);
    var a = 0.0;
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < 22)
      do {
        var j_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var x = q[imul(2, j_1) + 2 | 0] - q[imul(2, j_1)];
        var y = q[imul(2, j_1) + 3 | 0] - q[imul(2, j_1) + 1 | 0];
        // Inline function 'kotlin.math.hypot' call
        var n = hypot(x, y) * $this.o10_1;
        p.pu(dx + q[imul(2, j_1)] * $this.o10_1, dy + q[imul(2, j_1) + 1 | 0] * $this.o10_1, dx + q[imul(2, j_1) + 2 | 0] * $this.o10_1, dy + q[imul(2, j_1) + 3 | 0] * $this.o10_1, r, a + n / 2, rgb, light);
        a = a + n;
      }
       while (inductionVariable_1 < 22);
  }
  function basket($this, p, x, y, s, c, filled, light, alpha) {
    var rgb = get_PALETTE()[c];
    p.ju(x, y + s * 0.2, s * 0.44, s * 0.3, s * 0.16, s * 0.12, 0.3 * alpha);
    p.iu(x, y - s * 0.14, s * 0.44, s * 0.16, s * 0.14, shade(rgb, 0.42), alpha);
    var inductionVariable = 0;
    if (inductionVariable < filled)
      do {
        var n = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.ry(p, x + (n - (filled - 1 | 0) / 2.0) * s * 0.25, y - s * 0.2, s * 0.15, c, n * 0.3, 1.05, alpha);
      }
       while (inductionVariable < filled);
    p.su(x, y + s * 0.14, s * 0.42, s * 0.27, s * 0.13, s * 0.085, blend(rgb, 16773336, 0.12), light, alpha);
    p.pu(x - s * 0.41, y - s * 0.1, x + s * 0.41, y - s * 0.1, s * 0.055, 0.0, blend(rgb, 16777215, 0.2), light, alpha);
    if (s > $this.w10_1 * 0.7) {
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 2)
        do {
          var n_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          p.iu(x + (n_0 - 1 | 0) * s * 0.19, y + s * 0.16, s * 0.065, s * 0.065, s * 0.065, n_0 < filled ? 16777215 : shade(rgb, 0.5), alpha, s * 0.016, 16777215);
        }
         while (inductionVariable_0 <= 2);
    }
    if ($this.jf_1) {
      p.av(15 + c | 0, x, y + s * 0.16, s * 0.2, 16777215, alpha);
    }
  }
  function Companion_19() {
    this.a11_1 = 22;
    this.b11_1 = 100;
  }
  var Companion_instance_19;
  function Companion_getInstance_19() {
    return Companion_instance_19;
  }
  function At_TABLE_getInstance() {
    static_init_4();
    return At_TABLE_instance;
  }
  function At_FLY_getInstance_0() {
    static_init_4();
    return At_FLY_instance_0;
  }
  function At_PEG_getInstance() {
    static_init_4();
    return At_PEG_instance;
  }
  function At_GONE_getInstance_0() {
    static_init_4();
    return At_GONE_instance_0;
  }
  function Mess(k, stripes) {
    Show.call(this, k, stripes);
    this.b10_1 = k;
    this.c10_1 = this.b10_1.vo_1;
    var tmp = this;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.c10_1.gp_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = Curve_instance.pd(item.lp_1, 22);
      destination.f(tmp$ret$2);
    }
    tmp.d10_1 = destination;
    var tmp_0 = this;
    // Inline function 'kotlin.collections.map' call
    var this_1 = this.c10_1.gp_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_0 = this_1.g();
    while (_iterator__ex2g4s_0.h()) {
      var item_0 = _iterator__ex2g4s_0.i();
      var tmp$ret$5 = Curve_instance.qd(item_0.lp_1);
      destination_0.f(tmp$ret$5);
    }
    tmp_0.e10_1 = destination_0;
    var tmp_1 = this;
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_2 = this.c10_1.gp_1;
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var index = 0;
    var _iterator__ex2g4s_1 = this_2.g();
    while (_iterator__ex2g4s_1.h()) {
      var item_1 = _iterator__ex2g4s_1.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      // Inline function 'kotlin.also' call
      var this_3 = new Yarn();
      this_3.sy_1 = this.b10_1.qp(i) ? At_TABLE_getInstance() : At_GONE_getInstance_0();
      this_3.az_1 = !item_1.np_1 || this.b10_1.rp(i);
      destination_1.f(this_3);
    }
    tmp_1.f10_1 = destination_1;
    var tmp_2 = this;
    var tmp_3 = 0;
    var tmp_4 = this.c10_1.ip_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_5 = Array(tmp_4);
    while (tmp_3 < tmp_4) {
      var tmp_6 = tmp_3;
      // Inline function 'kotlin.also' call
      var this_4 = new Basket();
      this_4.dz_1 = this.b10_1.yo_1[tmp_6];
      this_4.ez_1 = this.b10_1.zo_1[tmp_6];
      tmp_5[tmp_6] = this_4;
      tmp_3 = tmp_3 + 1 | 0;
    }
    tmp_2.g10_1 = tmp_5;
    this.h10_1 = this.b10_1.ap_1;
    this.i10_1 = ArrayList_init_$Create$();
    this.j10_1 = new Float32Array(this.c10_1.ip_1);
    this.k10_1 = new Float32Array(10);
    this.l10_1 = -9.0;
    this.m10_1 = -1;
    this.n10_1 = this.c10_1.hp_1.length;
    var inductionVariable = 0;
    var last = this.b10_1.bp_1;
    if (inductionVariable < last)
      do {
        var i_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.b10_1.cp_1[i_0] >= 0) {
          // Inline function 'kotlin.let' call
          var it = this.f10_1.j(this.b10_1.cp_1[i_0]);
          it.sy_1 = At_PEG_getInstance();
          it.wy_1 = i_0;
          it.zy_1 = true;
          it.az_1 = true;
        }
      }
       while (inductionVariable < last);
    this.o10_1 = 1.0;
    this.p10_1 = 0.0;
    this.q10_1 = 0.0;
    this.r10_1 = 1.0;
    this.s10_1 = 0.0;
    this.t10_1 = 0.0;
    this.u10_1 = 0.0;
    this.v10_1 = 0.0;
    this.w10_1 = 1.0;
    this.x10_1 = 0.0;
    this.y10_1 = 1.0;
    this.z10_1 = new Float32Array(2);
  }
  protoOf(Mess).iy = function () {
    return this.n10_1;
  };
  protoOf(Mess).jy = function () {
    var ww = this.pf_1 - this.nf_1;
    var hh = this.qf_1 - this.of_1;
    var spots = this.c10_1.jp_1 + 1 | 0;
    var right = this.ly() ? this.nf_1 + ww * this.ky() : this.pf_1;
    var across = 0.95 / (this.c10_1.ip_1 * 1.06 + 1.77);
    var cx;
    var mid;
    if (this.ly()) {
      var rw = this.pf_1 - right;
      mid = (right + this.pf_1) / 2;
      var tmp = this;
      var tmp0 = rw * 0.95 / spots;
      // Inline function 'kotlin.math.min' call
      var b = hh * 0.2;
      tmp.r10_1 = Math.min(tmp0, b);
      var tmp_0 = this;
      var tmp0_0 = rw * across;
      // Inline function 'kotlin.math.min' call
      var b_0 = hh * 0.34;
      tmp_0.w10_1 = Math.min(tmp0_0, b_0);
      var tmp_1 = this;
      var tmp0_1 = (right - this.nf_1) * 0.97 / 100.0;
      // Inline function 'kotlin.math.min' call
      var b_1 = hh * 0.98 / 104.0;
      tmp_1.o10_1 = Math.min(tmp0_1, b_1);
      cx = (this.nf_1 + right) / 2;
      this.q10_1 = this.of_1 + (hh - 104.0 * this.o10_1) / 2;
      this.v10_1 = this.of_1 + hh * 0.3;
      this.t10_1 = this.of_1 + hh * 0.72;
    } else {
      mid = (this.nf_1 + this.pf_1) / 2;
      cx = mid;
      var tmp_2 = this;
      var tmp0_2 = ww * 0.97 / spots;
      // Inline function 'kotlin.math.min' call
      var b_2 = hh * 0.105;
      tmp_2.r10_1 = Math.min(tmp0_2, b_2);
      var tmp_3 = this;
      var tmp0_3 = ww * across;
      // Inline function 'kotlin.math.min' call
      var b_3 = hh * 0.135;
      tmp_3.w10_1 = Math.min(tmp0_3, b_3);
      var room = hh - this.r10_1 * 1.5 - this.w10_1 * 1.22;
      var tmp_4 = this;
      var tmp0_4 = ww * 0.985 / 100.0;
      // Inline function 'kotlin.math.min' call
      var b_4 = room * 0.97 / 104.0;
      tmp_4.o10_1 = Math.min(tmp0_4, b_4);
      var slack = (room - this.o10_1 * 104.0) / 2;
      this.v10_1 = this.of_1 + this.w10_1 * 0.62 + slack * 0.5;
      this.q10_1 = this.of_1 + this.w10_1 * 1.22 + slack;
      this.t10_1 = this.qf_1 - this.r10_1 * 0.72 - slack * 0.5;
    }
    this.p10_1 = cx - 100.0 * this.o10_1 / 2;
    this.s10_1 = mid - (spots - 1 | 0) * this.r10_1 / 2;
    this.y10_1 = this.w10_1 * 0.52;
    var whole = this.c10_1.ip_1 * this.w10_1 * 1.06 + 3.4 * this.y10_1;
    this.u10_1 = mid - whole / 2 + this.w10_1 * 0.53;
    this.x10_1 = this.u10_1 + this.c10_1.ip_1 * this.w10_1 * 1.06 - this.w10_1 * 0.53 + this.y10_1 * 0.62;
  };
  protoOf(Mess).ml = function () {
    var tmp;
    if (this.i10_1.q()) {
      var tmp0 = this.f10_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.q();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (element.sy_1.equals(At_FLY_getInstance_0())) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Mess).uj = function (tape) {
    var last = this.hf_1;
    var i = 0;
    while (i < tape.qb_1) {
      var d = tape.pb_1;
      var a = d[i + 1 | 0];
      var b = d[i + 2 | 0];
      var c = d[i + 3 | 0];
      switch (d[i]) {
        case 6:
          var y = this.f10_1.j(a);
          var tmp;
          if (y.sy_1.equals(At_TABLE_getInstance())) {
            tmp = this.hf_1;
          } else {
            var tmp0 = last;
            // Inline function 'kotlin.math.max' call
            var b_0 = this.j10_1[b];
            var tmp0_0 = Math.max(tmp0, b_0);
            // Inline function 'kotlin.math.max' call
            var b_1 = y.uy_1 + 0.02;
            tmp = Math.max(tmp0_0, b_1);
          }

          var go = tmp;
          var tmp0_1 = go + (y.sy_1.equals(At_TABLE_getInstance()) ? 0.52 : 0.3);
          // Inline function 'kotlin.math.max' call

          var b_2 = this.j10_1[b] + 0.06;
          var land = Math.max(tmp0_1, b_2);
          plan_0(this, go, 6, a, b, 0);
          y.uy_1 = land;
          plan_0(this, land, 100, a, b, c);
          last = land - (y.sy_1.equals(At_TABLE_getInstance()) ? 0.0 : 0.16);
          if (y.wy_1 >= 0) {
            var tmp_0 = y.wy_1;
            var tmp0_2 = this.k10_1[y.wy_1];
            // Inline function 'kotlin.math.max' call
            var b_3 = go + 0.1;
            var tmp$ret$3 = Math.max(tmp0_2, b_3);
            this.k10_1[tmp_0] = tmp$ret$3;
          }

          // Inline function 'kotlin.math.max' call

          var a_0 = this.j10_1[b];
          var tmp$ret$4 = Math.max(a_0, land);
          this.j10_1[b] = tmp$ret$4;
          break;
        case 5:
          var y_0 = this.f10_1.j(a);
          var tmp_1 = y_0;
          var tmp0_3 = this.hf_1 + 0.52;
          // Inline function 'kotlin.math.max' call

          var b_4 = this.k10_1[b];
          tmp_1.uy_1 = Math.max(tmp0_3, b_4);
          plan_0(this, this.hf_1, 5, a, b, 0);
          break;
        case 7:
          var at = this.j10_1[a] + 0.12;
          plan_0(this, at, 7, a, b, c);
          this.j10_1[a] = at + 0.34;
          last = this.j10_1[a];
          break;
      }
      i = i + 4 | 0;
    }
    var inductionVariable = 0;
    var last_0 = this.f10_1.k() - 1 | 0;
    if (inductionVariable <= last_0)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!this.f10_1.j(j).az_1 && this.b10_1.rp(j)) {
          this.f10_1.j(j).az_1 = true;
          this.f10_1.j(j).bz_1 = 1.0;
          mid(this, j);
          this.gf_1.hy(Cue_REVEAL_getInstance(), this.z10_1[0], this.z10_1[1], this.c10_1.gp_1.j(j).kp_1);
        }
      }
       while (inductionVariable <= last_0);
  };
  protoOf(Mess).my = function (dt) {
    $l$loop: while (true) {
      var tmp;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.i10_1.q()) {
        tmp = this.i10_1.j(0).jz_1 <= this.hf_1;
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      var a = this.i10_1.o2(0);
      switch (a.kz_1) {
        case 6:
        case 5:
          var y = this.f10_1.j(a.lz_1);
          if (y.sy_1.equals(At_PEG_getInstance())) {
            y.xy_1 = px(this, y.wy_1);
            y.yy_1 = this.t10_1;
            y.zy_1 = true;
          }

          y.sy_1 = At_FLY_getInstance_0();
          y.ty_1 = this.hf_1;
          if (a.kz_1 === 6) {
            y.vy_1 = a.mz_1;
            y.wy_1 = -1;
          } else
            y.wy_1 = a.mz_1;
          mid(this, a.lz_1);
          this.gf_1.hy(Cue_SEND_getInstance(), this.z10_1[0], this.z10_1[1], this.c10_1.gp_1.j(a.lz_1).kp_1);
          break;
        case 100:
          var o = this.g10_1[a.mz_1];
          o.ez_1 = a.nz_1;
          o.hz_1 = 1.0;
          this.f10_1.j(a.lz_1).sy_1 = At_GONE_getInstance_0();
          this.gf_1.ny(Cue_DROP_getInstance(), bxOf(this, a.mz_1), this.v10_1, this.c10_1.gp_1.j(a.lz_1).kp_1, a.nz_1 / 3.0);
          break;
        case 7:
          var o_0 = this.g10_1[a.lz_1];
          var tmp0 = this.if_1;
          // Inline function 'kotlin.collections.plusAssign' call

          var element = a.nz_1;
          tmp0.f(element);
          this.gf_1.hy(Cue_BASKET_getInstance(), bxOf(this, a.lz_1), this.v10_1, a.nz_1);
          o_0.dz_1 = a.mz_1;
          o_0.ez_1 = 0;
          o_0.iz_1 = this.hf_1;
          if (a.mz_1 >= 0) {
            var tmp_0 = this;
            var tmp0_0 = this.h10_1;
            // Inline function 'kotlin.math.max' call
            var b = a.mz_1 + 1 | 0;
            tmp_0.h10_1 = Math.max(tmp0_0, b);
          }

          break;
      }
    }
    var _iterator__ex2g4s = this.f10_1.g();
    while (_iterator__ex2g4s.h()) {
      var y_0 = _iterator__ex2g4s.i();
      var tmp_1 = y_0;
      // Inline function 'kotlin.math.max' call
      var b_0 = y_0.bz_1 - dt * 2.5;
      tmp_1.bz_1 = Math.max(0.0, b_0);
      if (y_0.sy_1.equals(At_FLY_getInstance_0()) && y_0.vy_1 < 0 && this.hf_1 >= y_0.uy_1) {
        y_0.sy_1 = At_PEG_getInstance();
        y_0.zy_1 = true;
        y_0.bz_1 = 0.6;
        this.gf_1.hy(Cue_PARK_getInstance(), px(this, y_0.wy_1), this.t10_1);
      }
    }
    var indexedObject = this.g10_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var o_1 = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var tmp_2 = o_1;
      // Inline function 'kotlin.math.max' call
      var b_1 = o_1.hz_1 - dt * 3;
      tmp_2.hz_1 = Math.max(0.0, b_1);
    }
  };
  protoOf(Mess).vm = function (x, y) {
    var tmp;
    var tmp_0;
    if (!this.lf_1 && this.b10_1.bp_1 === this.c10_1.jp_1) {
      // Inline function 'kotlin.math.abs' call
      var x_0 = x - px(this, this.b10_1.bp_1);
      tmp_0 = Math.abs(x_0) < this.r10_1 / 2;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      // Inline function 'kotlin.math.abs' call
      var x_1 = y - this.t10_1;
      tmp = Math.abs(x_1) < this.r10_1 * 0.55;
    } else {
      tmp = false;
    }
    if (tmp)
      return -2;
    var a = (x - this.p10_1) / this.o10_1;
    var c = (y - this.q10_1) / this.o10_1;
    if (a < -4 || c < -4 || a > 100.0 + 4 || c > 104.0 + 4)
      return -1;
    var inductionVariable = this.e10_1.k() - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        if (this.b10_1.qp(i) && Curve_instance.rd(a, c, this.e10_1.j(i)) < 2.7 * 1.15)
          return i;
      }
       while (0 <= inductionVariable);
    var best = -1;
    var near = 5.5;
    var inductionVariable_0 = 0;
    var last = this.e10_1.k() - 1 | 0;
    if (inductionVariable_0 <= last)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.b10_1.qp(i_0) && (this.lf_1 || this.b10_1.rp(i_0))) {
          var d = Curve_instance.rd(a, c, this.e10_1.j(i_0));
          if (d < near) {
            near = d;
            best = i_0;
          }
        }
      }
       while (inductionVariable_0 <= last);
    return best;
  };
  protoOf(Mess).sh = function (piece) {
    this.l10_1 = this.hf_1;
    this.m10_1 = piece;
    var tmp;
    if (!this.lf_1 && !this.b10_1.rp(piece)) {
      mid(this, piece);
      tmp = Note_COVERED_getInstance();
    } else {
      tmp = Note_FULL_getInstance();
    }
    return tmp;
  };
  protoOf(Mess).zv = function (move, out) {
    mid(this, move);
    out[0] = this.z10_1[0];
    out[1] = this.z10_1[1];
    out[2] = this.o10_1 * 14;
  };
  protoOf(Mess).yv = function (p) {
    var cx = this.p10_1 + 100.0 * this.o10_1 / 2;
    var cy = this.q10_1 + 104.0 * this.o10_1 / 2;
    p.ju(cx, cy + this.o10_1, 100.0 * this.o10_1 / 2, 104.0 * this.o10_1 / 2, this.o10_1 * 7, this.o10_1 * 3, 0.3);
    p.xu(cx, cy, 100.0 * this.o10_1 / 2, 104.0 * this.o10_1 / 2, this.o10_1 * 7, this.o10_1 * 3.4, 16774370);
    var R = 2.7 * this.o10_1;
    // Inline function 'kotlin.math.max' call
    var b = 0.35 - this.hf_1 + this.l10_1;
    var shake = Math.max(0.0, b);
    var held = shake > 0 && this.m10_1 >= 0 ? bitwiseAnd(this.c10_1.gp_1.j(this.m10_1).mp_1, this.b10_1.xo_1) : new Long(0, 0);
    var inductionVariable = 0;
    var last = this.d10_1.k() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var y = this.f10_1.j(i);
        if (!y.sy_1.equals(At_TABLE_getInstance()))
          continue $l$loop;
        var q = this.d10_1.j(i);
        var loose = this.b10_1.rp(i);
        var rgb = y.az_1 ? get_PALETTE()[this.c10_1.gp_1.j(i).kp_1] : 10722738;
        var tmp = this.p10_1;
        var tmp_0;
        if (i === this.m10_1) {
          // Inline function 'kotlin.math.sin' call
          var x = this.hf_1 * 60;
          tmp_0 = shake * Math.sin(x) * R;
        } else {
          tmp_0 = 0.0;
        }
        var dx = tmp + tmp_0;
        var warn = equalsLong(bitwiseAnd(shiftRight(held, i), new Long(1, 0)), new Long(1, 0));
        var tmp_1 = this.q10_1;
        var tmp_2 = R * (1 + 0.15 * y.bz_1);
        var tmp_3 = loose || this.lf_1 ? 1.0 : 0.86;
        var tmp_4;
        if (warn) {
          tmp_4 = true;
        } else {
          var tmp_5;
          if (this.lf_1) {
            // Inline function 'kotlin.math.sin' call
            var x_0 = this.hf_1 * 5 + i;
            tmp_5 = Math.sin(x_0) > 0.6;
          } else {
            tmp_5 = false;
          }
          tmp_4 = tmp_5;
        }
        strand(this, p, q, dx, tmp_1, tmp_2, rgb, tmp_3, tmp_4);
        if (!y.az_1) {
          p.av(12, dx + q[22] * this.o10_1, this.q10_1 + q[23] * this.o10_1, R * 1.9, 16777215);
        } else if (this.jf_1) {
          p.av(15 + this.c10_1.gp_1.j(i).kp_1 | 0, dx + q[8] * this.o10_1, this.q10_1 + q[9] * this.o10_1, R * 1.1, 16777215);
          p.av(15 + this.c10_1.gp_1.j(i).kp_1 | 0, dx + q[36] * this.o10_1, this.q10_1 + q[37] * this.o10_1, R * 1.1, 16777215);
        }
      }
       while (inductionVariable <= last);
    var x0 = px(this, 0) - this.r10_1 * 0.52;
    var x1 = px(this, this.c10_1.jp_1) + this.r10_1 * 0.52;
    p.ju((x0 + x1) / 2, this.t10_1 + this.r10_1 * 0.1, (x1 - x0) / 2, this.r10_1 * 0.56, this.r10_1 * 0.2, this.r10_1 * 0.14, 0.28);
    p.ru((x0 + x1) / 2, this.t10_1 + this.r10_1 * 0.06, (x1 - x0) / 2, this.r10_1 * 0.64, this.r10_1 * 0.2, 14129762);
    var inductionVariable_0 = 0;
    var last_0 = this.c10_1.jp_1;
    if (inductionVariable_0 <= last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (i_0 < this.b10_1.bp_1) {
          p.iu(px(this, i_0), this.t10_1 - this.r10_1 * 0.02, this.r10_1 * 0.44, this.r10_1 * 0.44, this.r10_1 * 0.44, 9329466, 0.75, this.r10_1 * 0.03, 7226153, -0.12);
        } else {
          this.py(p, px(this, i_0), this.t10_1 - this.r10_1 * 0.02, this.r10_1 * 0.96);
        }
      }
       while (!(i_0 === last_0));
    this.qy(p, x0 + this.r10_1 * 0.1, x1 - this.r10_1 * 0.1, this.t10_1 + this.r10_1 * 0.56, this.r10_1 * 0.14);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 2)
      $l$loop_0: do {
        var n = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var id = this.h10_1 + n | 0;
        if (id >= this.c10_1.hp_1.length)
          break $l$loop_0;
        basket(this, p, this.x10_1 + n * this.y10_1 * 0.92, this.v10_1 + this.w10_1 * 0.16, this.y10_1 * 0.86, this.c10_1.hp_1[id], 0, 0.92, 1.0 - n * 0.22);
      }
       while (inductionVariable_1 <= 2);
    var more = (this.c10_1.hp_1.length - this.h10_1 | 0) - 3 | 0;
    if (more > 0) {
      p.ev('+' + more, this.x10_1 + 2.78 * this.y10_1 * 0.92, this.v10_1 + this.w10_1 * 0.2, this.y10_1 * 0.34, 16777215);
    }
    var inductionVariable_2 = 0;
    var last_1 = this.g10_1.length - 1 | 0;
    if (inductionVariable_2 <= last_1)
      $l$loop_1: do {
        var o = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var q_0 = this.g10_1[o];
        if (q_0.dz_1 < 0)
          continue $l$loop_1;
        var s = spring((this.hf_1 - q_0.iz_1) / 0.34);
        basket(this, p, bxOf(this, o), this.v10_1, this.w10_1 * s * (1 + 0.07 * q_0.hz_1), this.c10_1.hp_1[q_0.dz_1], q_0.ez_1, 1.0, 1.0);
      }
       while (inductionVariable_2 <= last_1);
    var inductionVariable_3 = 0;
    var last_2 = this.f10_1.k() - 1 | 0;
    if (inductionVariable_3 <= last_2)
      do {
        var i_1 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var y_0 = this.f10_1.j(i_1);
        var c = this.c10_1.gp_1.j(i_1).kp_1;
        if (y_0.sy_1.equals(At_PEG_getInstance())) {
          this.oy(p, px(this, y_0.wy_1), this.t10_1 - this.r10_1 * 0.04, this.r10_1 * 0.36 * (1 + 0.15 * y_0.bz_1), c);
        } else if (y_0.sy_1.equals(At_FLY_getInstance_0())) {
          var tx = y_0.vy_1 >= 0 ? bxOf(this, y_0.vy_1) : px(this, y_0.wy_1);
          var ty = y_0.vy_1 >= 0 ? this.v10_1 - this.w10_1 * 0.1 : this.t10_1;
          var tmp_6 = this.hf_1 - y_0.ty_1;
          // Inline function 'kotlin.math.max' call
          var b_0 = y_0.uy_1 - y_0.ty_1;
          var tmp$ret$3 = Math.max(0.01, b_0);
          var s_0 = coerceIn_0(tmp_6 / tmp$ret$3, 0.0, 1.0);
          if (y_0.zy_1) {
            var tmp_7 = mixed(y_0.xy_1, tx, ease(s_0));
            var tmp_8 = mixed(y_0.yy_1, ty, ease(s_0));
            // Inline function 'kotlin.math.sin' call
            var x_1 = s_0 * 3.141592653589793;
            var tmp$ret$4 = Math.sin(x_1);
            this.oy(p, tmp_7, tmp_8 - tmp$ret$4 * this.r10_1 * 0.6, this.r10_1 * 0.34, c, s_0 * 2);
          } else {
            fly(this, p, i_1, tx, ty, s_0, c);
          }
        }
      }
       while (inductionVariable_3 <= last_2);
  };
  var static_init_called_5;
  function static_init_5() {
    if (static_init_called_5)
      return Unit_instance;
    static_init_called_5 = true;
    Note_NONE_instance = new Note('NONE', 0);
    Note_FULL_instance = new Note('FULL', 1);
    Note_FROZEN_instance = new Note('FROZEN', 2);
    Note_TIED_instance = new Note('TIED', 3);
    Note_COVERED_instance = new Note('COVERED', 4);
    Note_PICK_instance = new Note('PICK', 5);
    Note_WAIT_instance = new Note('WAIT', 6);
  }
  var Note_NONE_instance;
  var Note_FULL_instance;
  var Note_FROZEN_instance;
  var Note_TIED_instance;
  var Note_COVERED_instance;
  var Note_PICK_instance;
  var Note_WAIT_instance;
  function Note(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_6;
  function static_init_6() {
    if (static_init_called_6)
      return Unit_instance;
    static_init_called_6 = true;
    Cue_TAP_instance = new Cue('TAP', 0);
    Cue_SEND_instance = new Cue('SEND', 1);
    Cue_PULL_instance = new Cue('PULL', 2);
    Cue_DONE_instance = new Cue('DONE', 3);
    Cue_TWIST_instance = new Cue('TWIST', 4);
    Cue_PARK_instance = new Cue('PARK', 5);
    Cue_DROP_instance = new Cue('DROP', 6);
    Cue_BASKET_instance = new Cue('BASKET', 7);
    Cue_LAND_instance = new Cue('LAND', 8);
    Cue_PEG_instance = new Cue('PEG', 9);
    Cue_REFUSE_instance = new Cue('REFUSE', 10);
    Cue_COVERED_instance = new Cue('COVERED', 11);
    Cue_ICE_STEP_instance = new Cue('ICE_STEP', 12);
    Cue_THAW_instance = new Cue('THAW', 13);
    Cue_REVEAL_instance = new Cue('REVEAL', 14);
    Cue_HOOK_instance = new Cue('HOOK', 15);
    Cue_SHUFFLE_instance = new Cue('SHUFFLE', 16);
    Cue_UNLOCK_instance = new Cue('UNLOCK', 17);
    Cue_WIN_instance = new Cue('WIN', 18);
    Cue_STUCK_instance = new Cue('STUCK', 19);
  }
  var Cue_TAP_instance;
  var Cue_SEND_instance;
  var Cue_PULL_instance;
  var Cue_DONE_instance;
  var Cue_TWIST_instance;
  var Cue_PARK_instance;
  var Cue_DROP_instance;
  var Cue_BASKET_instance;
  var Cue_LAND_instance;
  var Cue_PEG_instance;
  var Cue_REFUSE_instance;
  var Cue_COVERED_instance;
  var Cue_ICE_STEP_instance;
  var Cue_THAW_instance;
  var Cue_REVEAL_instance;
  var Cue_HOOK_instance;
  var Cue_SHUFFLE_instance;
  var Cue_UNLOCK_instance;
  var Cue_WIN_instance;
  var Cue_STUCK_instance;
  function Cue(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Companion_20() {
    this.c11_1 = -1;
    this.d11_1 = -2;
  }
  var Companion_instance_20;
  function Companion_getInstance_20() {
    return Companion_instance_20;
  }
  function Show(puzzle, stripes) {
    this.ff_1 = puzzle;
    this.gf_1 = new Cues();
    this.hf_1 = 0.0;
    this.if_1 = ArrayList_init_$Create$_1(stripes);
    this.jf_1 = false;
    this.kf_1 = true;
    this.lf_1 = false;
    this.mf_1 = null;
    this.nf_1 = 0.0;
    this.of_1 = 0.0;
    this.pf_1 = 0.0;
    this.qf_1 = 0.0;
    this.rf_1 = new Float32Array(3);
  }
  protoOf(Show).xj = function (id) {
    return true;
  };
  protoOf(Show).ly = function () {
    return this.pf_1 - this.nf_1 > (this.qf_1 - this.of_1) * 1.05;
  };
  protoOf(Show).ky = function () {
    return 0.5 + 0.07 * coerceIn_0(((this.pf_1 - this.nf_1) / (this.qf_1 - this.of_1) - 1.3) / 0.5, 0.0, 1.0);
  };
  protoOf(Show).fv = function (l, t, r, b) {
    this.nf_1 = l;
    this.of_1 = t;
    this.pf_1 = r;
    this.qf_1 = b;
    if (r - l > 9 && b - t > 9) {
      this.jy();
    }
  };
  protoOf(Show).xv = function (dt) {
    this.hf_1 = this.hf_1 + dt;
    this.my(dt);
  };
  protoOf(Show).cn = function () {
  };
  protoOf(Show).py = function (p, x, y, s) {
    this.rf_1[0] = x;
    this.rf_1[1] = y;
    this.rf_1[2] = s;
    // Inline function 'kotlin.math.sin' call
    var x_0 = this.hf_1 * 4;
    var k = 1 + 0.05 * Math.sin(x_0);
    p.iu(x, y, s * 0.46, s * 0.46, s * 0.16, 8019102, 0.35, s * 0.035, 16777215);
    p.av(10, x, y - (this.kf_1 ? s * 0.13 : 0.0), s * 0.3 * k, 10219660);
    if (this.kf_1) {
      p.av(28, x, y + s * 0.2, s * 0.24, 16777215);
    }
  };
  protoOf(Show).qy = function (p, x0, x1, y, h) {
    p.iu((x0 + x1) / 2, y, (x1 - x0) / 2, h / 2, h * 0.3, 4927339, 0.28);
    var tmp0 = this.iy();
    // Inline function 'kotlin.math.max' call
    var b = this.if_1.k();
    var tmp$ret$0 = Math.max(tmp0, b);
    var n = coerceAtLeast(tmp$ret$0, 1);
    var w = (x1 - x0) / n;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = w / h * 1.3;
    // Inline function 'kotlin.math.max' call
    var b_0 = roundToInt(this_0);
    var k = Math.max(1, b_0);
    var cw = w / k;
    var _iterator__ex2g4s = listOf_0([true, false]).g();
    while (_iterator__ex2g4s.h()) {
      var back = _iterator__ex2g4s.i();
      var inductionVariable = 1;
      if (0 <= inductionVariable)
        do {
          var q = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var inductionVariable_0 = 0;
          var last = this.if_1.k() - 1 | 0;
          if (inductionVariable_0 <= last)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var inductionVariable_1 = 0;
              if (inductionVariable_1 < k)
                do {
                  var j = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  p.lu(x0 + i * w + (j + 0.5) * cw, y + (q - 0.5) * h / 2, cw / 2, h / 4, get_PALETTE()[this.if_1.j(i)], VOID, VOID, back, imul(j, 3) + q | 0);
                }
                 while (inductionVariable_1 < k);
            }
             while (inductionVariable_0 <= last);
        }
         while (0 <= inductionVariable);
    }
  };
  protoOf(Show).ry = function (p, x, y, r, color, turn, light, alpha) {
    p.ju(x, y + r * 0.5, r * 0.8, r * 0.55, r * 0.5, r * 0.5, 0.28 * alpha);
    p.nu(x, y, r, r, r, r * 0.3, turn, get_PALETTE()[color], light, alpha, VOID, VOID, 0.6);
    if (this.jf_1) {
      p.av(15 + color | 0, x, y, r * 0.8, 16777215, alpha);
    }
  };
  protoOf(Show).oy = function (p, x, y, r, color, turn, light, alpha, $super) {
    turn = turn === VOID ? 0.0 : turn;
    light = light === VOID ? 1.0 : light;
    alpha = alpha === VOID ? 1.0 : alpha;
    var tmp;
    if ($super === VOID) {
      this.ry(p, x, y, r, color, turn, light, alpha);
      tmp = Unit_instance;
    } else {
      tmp = $super.ry.call(this, p, x, y, r, color, turn, light, alpha);
    }
    return tmp;
  };
  protoOf(Show).aw = function (p, x, y, s) {
    // Inline function 'kotlin.math.sin' call
    var x_0 = this.hf_1 * 4.2;
    // Inline function 'kotlin.math.abs' call
    var x_1 = Math.sin(x_0);
    var k = Math.abs(x_1);
    p.tu(x, y, s * 0.5, s * 0.5, s * 0.25, s * (0.1 + 0.05 * k), 16774056, 0.85);
    p.av(16, x, y - s * (0.82 + 0.14 * k), s * 0.42, 16767291, VOID, VOID, 3.141592653589793);
  };
  function Cues() {
    var tmp = this;
    var tmp_0 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(96);
    while (tmp_0 < 96) {
      tmp_1[tmp_0] = Cue_TAP_getInstance();
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.gl_1 = tmp_1;
    this.hl_1 = new Float32Array(96);
    this.il_1 = new Float32Array(96);
    this.jl_1 = new Int32Array(96);
    this.kl_1 = new Float32Array(96);
    this.ll_1 = 0;
  }
  protoOf(Cues).ny = function (k, x, y, color, value) {
    if (this.ll_1 < 96) {
      this.gl_1[this.ll_1] = k;
      this.hl_1[this.ll_1] = x;
      this.il_1[this.ll_1] = y;
      this.jl_1[this.ll_1] = color;
      this.kl_1[this.ll_1] = value;
      this.ll_1 = this.ll_1 + 1 | 0;
    }
  };
  protoOf(Cues).hy = function (k, x, y, color, value, $super) {
    x = x === VOID ? 0.0 : x;
    y = y === VOID ? 0.0 : y;
    color = color === VOID ? -1 : color;
    value = value === VOID ? 0.0 : value;
    var tmp;
    if ($super === VOID) {
      this.ny(k, x, y, color, value);
      tmp = Unit_instance;
    } else {
      tmp = $super.ny.call(this, k, x, y, color, value);
    }
    return tmp;
  };
  function ease(t) {
    var x = coerceIn_0(t, 0.0, 1.0);
    return x * x * (3 - 2 * x);
  }
  function spring(t) {
    var x = coerceIn_0(t, 0.0, 1.0) - 1;
    return 1 + 2.2 * x * x * x + 1.2 * x * x;
  }
  function mixed(a, b, k) {
    return a + (b - a) * k;
  }
  function shade(rgb, k) {
    return shade$c(rgb, k, 16) << 16 | shade$c(rgb, k, 8) << 8 | shade$c(rgb, k, 0);
  }
  function blend(a, b, k) {
    return blend$c(a, b, k, 16) << 16 | blend$c(a, b, k, 8) << 8 | blend$c(a, b, k, 0);
  }
  function shade$c($rgb, $k, s) {
    return coerceIn(numberToInt(($rgb >> s & 255) * $k), 0, 255);
  }
  function blend$c($a, $b, $k, s) {
    return coerceIn(numberToInt(mixed($a >> s & 255, $b >> s & 255, $k)), 0, 255);
  }
  function Note_NONE_getInstance() {
    static_init_5();
    return Note_NONE_instance;
  }
  function Note_FULL_getInstance() {
    static_init_5();
    return Note_FULL_instance;
  }
  function Note_FROZEN_getInstance() {
    static_init_5();
    return Note_FROZEN_instance;
  }
  function Note_TIED_getInstance() {
    static_init_5();
    return Note_TIED_instance;
  }
  function Note_COVERED_getInstance() {
    static_init_5();
    return Note_COVERED_instance;
  }
  function Note_PICK_getInstance() {
    static_init_5();
    return Note_PICK_instance;
  }
  function Note_WAIT_getInstance() {
    static_init_5();
    return Note_WAIT_instance;
  }
  function Cue_TAP_getInstance() {
    static_init_6();
    return Cue_TAP_instance;
  }
  function Cue_SEND_getInstance() {
    static_init_6();
    return Cue_SEND_instance;
  }
  function Cue_PULL_getInstance() {
    static_init_6();
    return Cue_PULL_instance;
  }
  function Cue_DONE_getInstance() {
    static_init_6();
    return Cue_DONE_instance;
  }
  function Cue_TWIST_getInstance() {
    static_init_6();
    return Cue_TWIST_instance;
  }
  function Cue_PARK_getInstance() {
    static_init_6();
    return Cue_PARK_instance;
  }
  function Cue_DROP_getInstance() {
    static_init_6();
    return Cue_DROP_instance;
  }
  function Cue_BASKET_getInstance() {
    static_init_6();
    return Cue_BASKET_instance;
  }
  function Cue_LAND_getInstance() {
    static_init_6();
    return Cue_LAND_instance;
  }
  function Cue_PEG_getInstance() {
    static_init_6();
    return Cue_PEG_instance;
  }
  function Cue_REFUSE_getInstance() {
    static_init_6();
    return Cue_REFUSE_instance;
  }
  function Cue_COVERED_getInstance() {
    static_init_6();
    return Cue_COVERED_instance;
  }
  function Cue_ICE_STEP_getInstance() {
    static_init_6();
    return Cue_ICE_STEP_instance;
  }
  function Cue_THAW_getInstance() {
    static_init_6();
    return Cue_THAW_instance;
  }
  function Cue_REVEAL_getInstance() {
    static_init_6();
    return Cue_REVEAL_instance;
  }
  function Cue_HOOK_getInstance() {
    static_init_6();
    return Cue_HOOK_instance;
  }
  function Cue_SHUFFLE_getInstance() {
    static_init_6();
    return Cue_SHUFFLE_instance;
  }
  function Cue_UNLOCK_getInstance() {
    static_init_6();
    return Cue_UNLOCK_instance;
  }
  function Cue_WIN_getInstance() {
    static_init_6();
    return Cue_WIN_instance;
  }
  function Cue_STUCK_getInstance() {
    static_init_6();
    return Cue_STUCK_instance;
  }
  function Ring(color) {
    this.e11_1 = color;
    this.f11_1 = 0.0;
    this.g11_1 = 0.0;
    this.h11_1 = 0.0;
    this.i11_1 = 0.0;
    this.j11_1 = 0.0;
    this.k11_1 = -1.0;
    this.l11_1 = true;
    this.m11_1 = 0.0;
    this.n11_1 = 0;
    this.o11_1 = 0;
    this.p11_1 = false;
  }
  function reveal($this, tell) {
    var _iterator__ex2g4s = $this.ok_1.g();
    $l$loop: while (_iterator__ex2g4s.h()) {
      var p = _iterator__ex2g4s.i();
      var k = p.k() - 1 | 0;
      var tmp0_safe_receiver = lastOrNull_0(p);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.e11_1;
      var tmp;
      if (tmp1_elvis_lhs == null) {
        continue $l$loop;
      } else {
        tmp = tmp1_elvis_lhs;
      }
      var c = tmp;
      while (k >= 0 && p.j(k).e11_1 === c) {
        if (!p.j(k).l11_1) {
          p.j(k).l11_1 = true;
          p.j(k).m11_1 = 1.0;
          if (tell) {
            $this.gf_1.hy(Cue_REVEAL_getInstance(), p.j(k).f11_1, p.j(k).g11_1, c);
          }
        }
        k = k - 1 | 0;
      }
    }
  }
  function _get_count__iw3m8u($this) {
    return $this.ok_1.k() + (_get_extra__ht2slb($this) ? 0 : 1) | 0;
  }
  function _get_extra__ht2slb($this) {
    return $this.mk_1.lh_1.k() > $this.mk_1.ih_1.eq_1.k();
  }
  function xOf($this, p) {
    var row = p / $this.vk_1 | 0;
    var n = $this.mk_1.ih_1.eq_1.k() + 1 | 0;
    var tmp0 = $this.vk_1;
    // Inline function 'kotlin.math.min' call
    var b = n - imul(row, $this.vk_1) | 0;
    var inRow = Math.min(tmp0, b);
    return $this.yk_1 + (p % $this.vk_1 | 0) * $this.wk_1 + ($this.vk_1 - inRow | 0) * $this.wk_1 / 2;
  }
  function foot_0($this, p) {
    return $this.zk_1 + ((p / $this.vk_1 | 0) + 1 | 0) * $this.xk_1 - $this.al_1 * 0.62;
  }
  function yOf($this, p, k) {
    return foot_0($this, p) - $this.al_1 * (k + 0.55);
  }
  function Companion_21() {
    this.q11_1 = 0.3;
  }
  var Companion_instance_21;
  function Companion_getInstance_21() {
    return Companion_instance_21;
  }
  function Stand(g, stripes, lowest) {
    lowest = lowest === VOID ? null : lowest;
    Show.call(this, g, stripes);
    this.mk_1 = g;
    this.nk_1 = this.mk_1.ih_1.fq_1;
    var tmp = this;
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_0 = this.mk_1.lh_1;
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var index = 0;
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var p = checkIndexOverflow(_unary__edvuaz);
      // Inline function 'kotlin.collections.mapIndexed' call
      // Inline function 'kotlin.collections.mapIndexedTo' call
      var destination_0 = ArrayList_init_$Create$_0(item.length);
      var index_0 = 0;
      var inductionVariable = 0;
      var last = item.length;
      while (inductionVariable < last) {
        var item_0 = item[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz_0 = index_0;
        index_0 = _unary__edvuaz_0 + 1 | 0;
        // Inline function 'kotlin.also' call
        var this_1 = new Ring(item_0);
        this_1.n11_1 = p;
        this_1.o11_1 = _unary__edvuaz_0;
        destination_0.f(this_1);
      }
      var tmp$ret$2 = ArrayList_init_$Create$_1(destination_0);
      destination.f(tmp$ret$2);
    }
    tmp.ok_1 = ArrayList_init_$Create$_1(destination);
    var tmp_0 = this;
    var tmp_1 = 0;
    var tmp_2 = new Float32Array(32);
    while (tmp_1 < 32) {
      tmp_2[tmp_1] = -9.0;
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.pk_1 = tmp_2;
    this.qk_1 = ArrayList_init_$Create$();
    this.rk_1 = -1;
    this.sk_1 = -9.0;
    this.tk_1 = -1;
    var tmp_3 = this;
    var tmp0 = this.mk_1.ih_1.eq_1;
    var tmp$ret$9;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp_4;
      if (isInterface(tmp0, Collection)) {
        tmp_4 = tmp0.q();
      } else {
        tmp_4 = false;
      }
      if (tmp_4) {
        tmp$ret$9 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s_0 = tmp0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element = _iterator__ex2g4s_0.i();
        // Inline function 'kotlin.collections.isNotEmpty' call
        // Inline function 'kotlin.collections.isEmpty' call
        if (!(element.length === 0)) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$9 = count;
    }
    tmp_3.uk_1 = tmp$ret$9;
    if (this.nk_1) {
      var iterator = this.ok_1.g();
      var index_1 = 0;
      while (iterator.h()) {
        var p_0 = index_1;
        index_1 = index_1 + 1 | 0;
        var a = iterator.i();
        var tmp1_elvis_lhs = lowest == null ? null : getOrNull(lowest, p_0);
        var low = tmp1_elvis_lhs == null ? a.k() : tmp1_elvis_lhs;
        var iterator_0 = a.g();
        var index_2 = 0;
        while (iterator_0.h()) {
          var i = index_2;
          index_2 = index_2 + 1 | 0;
          var q = iterator_0.i();
          q.l11_1 = i >= (low - 1 | 0);
        }
      }
    }
    reveal(this, false);
    var inductionVariable_0 = 0;
    var last_0 = this.ok_1.k() - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var p_1 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.mk_1.wm(p_1)) {
          this.pk_1[p_1] = -5.0;
        }
      }
       while (inductionVariable_0 <= last_0);
    this.vk_1 = 1;
    this.wk_1 = 1.0;
    this.xk_1 = 1.0;
    this.yk_1 = 0.0;
    this.zk_1 = 0.0;
    this.al_1 = 1.0;
    this.bl_1 = 1.0;
    this.cl_1 = 0.0;
    this.dl_1 = 0.0;
  }
  protoOf(Stand).iy = function () {
    return this.uk_1;
  };
  protoOf(Stand).jy = function () {
    var ww = this.pf_1 - this.nf_1;
    var hh = this.qf_1 - this.of_1;
    var n = this.mk_1.ih_1.eq_1.k() + 1 | 0;
    var tmp = this;
    // Inline function 'kotlin.math.min' call
    tmp.dl_1 = Math.min(ww, hh) * 0.03;
    var free = hh - this.dl_1 * 2.4;
    var best = 0.0;
    var inductionVariable = 1;
    if (inductionVariable <= n)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var rows = ((n + c | 0) - 1 | 0) / c | 0;
        var a = ww / c;
        var h = free / rows;
        var tmp0 = a * 0.98;
        // Inline function 'kotlin.math.min' call
        var b = h / ((this.mk_1.jh_1 + 2.1) * 0.3);
        var k = Math.min(tmp0, b);
        if (k > best) {
          best = k;
          this.vk_1 = c;
        }
      }
       while (!(c === n));
    var rows_0 = ((n + this.vk_1 | 0) - 1 | 0) / this.vk_1 | 0;
    var tmp_0 = this;
    var tmp0_0 = ww / this.vk_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = best * 1.16;
    tmp_0.wk_1 = Math.min(tmp0_0, b_0);
    this.bl_1 = best * 0.44;
    this.al_1 = this.bl_1 * 2 * 0.3 * 0.98;
    var tmp_1 = this;
    var tmp0_1 = free / rows_0;
    // Inline function 'kotlin.math.min' call
    var b_1 = this.al_1 * (this.mk_1.jh_1 + 2.1) * 1.12;
    tmp_1.xk_1 = Math.min(tmp0_1, b_1);
    this.yk_1 = (this.nf_1 + this.pf_1) / 2 - (this.vk_1 - 1 | 0) * this.wk_1 / 2;
    this.zk_1 = this.of_1 + (free - rows_0 * this.xk_1) / 2;
    this.cl_1 = this.qf_1 - this.dl_1 * 1.2;
    var _iterator__ex2g4s = this.ok_1.g();
    while (_iterator__ex2g4s.h()) {
      var p = _iterator__ex2g4s.i();
      var _iterator__ex2g4s_0 = p.g();
      while (_iterator__ex2g4s_0.h()) {
        var q = _iterator__ex2g4s_0.i();
        if (q.k11_1 < this.hf_1) {
          q.f11_1 = xOf(this, q.n11_1);
          q.g11_1 = yOf(this, q.n11_1, q.o11_1);
        }
      }
    }
  };
  protoOf(Stand).ml = function () {
    var tmp0 = this.ok_1;
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        var tmp$ret$2;
        $l$block_1: {
          // Inline function 'kotlin.collections.all' call
          var tmp_0;
          if (isInterface(element, Collection)) {
            tmp_0 = element.q();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$2 = true;
            break $l$block_1;
          }
          var _iterator__ex2g4s_0 = element.g();
          while (_iterator__ex2g4s_0.h()) {
            var element_0 = _iterator__ex2g4s_0.i();
            if (!(element_0.k11_1 < this.hf_1)) {
              tmp$ret$2 = false;
              break $l$block_1;
            }
          }
          tmp$ret$2 = true;
        }
        if (!tmp$ret$2) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(Stand).vm = function (x, y) {
    var inductionVariable = 0;
    var last = _get_count__iw3m8u(this);
    if (inductionVariable < last)
      do {
        var p = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp;
        var tmp_0;
        // Inline function 'kotlin.math.abs' call
        var x_0 = x - xOf(this, p);
        if (Math.abs(x_0) < this.wk_1 / 2) {
          tmp_0 = y > foot_0(this, p) - this.xk_1 + this.al_1 * 0.5;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp = y < foot_0(this, p) + this.al_1 * 0.8;
        } else {
          tmp = false;
        }
        if (tmp)
          return p >= this.ok_1.k() ? -2 : p;
      }
       while (inductionVariable < last);
    return -1;
  };
  protoOf(Stand).sh = function (piece) {
    this.sk_1 = this.hf_1;
    this.tk_1 = piece;
    return Note_NONE_getInstance();
  };
  protoOf(Stand).el = function (p) {
    this.rk_1 = p;
    if (p >= 0) {
      this.gf_1.hy(Cue_TAP_getInstance(), xOf(this, p), yOf(this, p, this.ok_1.j(p).k()), this.mk_1.gq(p));
    }
  };
  protoOf(Stand).uj = function (tape) {
    var i = 0;
    while (i < tape.qb_1) {
      var d = tape.pb_1;
      var a = d[i + 1 | 0];
      var b = d[i + 2 | 0];
      var k = d[i + 3 | 0];
      if (d[i] === 8) {
        var inductionVariable = 0;
        if (inductionVariable < k)
          do {
            var n = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var q = this.ok_1.j(a).o2(this.ok_1.j(a).k() - 1 | 0);
            q.h11_1 = q.f11_1;
            q.i11_1 = q.g11_1;
            q.n11_1 = b;
            q.o11_1 = this.ok_1.j(b).k();
            q.j11_1 = this.hf_1 + n * 0.06;
            q.k11_1 = q.j11_1 + 0.34;
            q.p11_1 = true;
            // Inline function 'kotlin.collections.plusAssign' call
            this.ok_1.j(b).f(q);
          }
           while (inductionVariable < k);
      } else if (d[i] === 9) {
        var tmp0 = this.qk_1;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = to(this.hf_1 + 0.5, a);
        tmp0.f(element);
      }
      i = i + 4 | 0;
    }
    this.rk_1 = -1;
    reveal(this, true);
  };
  protoOf(Stand).cn = function () {
    while (this.ok_1.k() < this.mk_1.lh_1.k()) {
      var tmp0 = this.ok_1;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = ArrayList_init_$Create$();
      tmp0.f(element);
    }
    this.jy();
  };
  protoOf(Stand).my = function (dt) {
    var inductionVariable = 0;
    var last = this.ok_1.k() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var p = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var top = this.ok_1.j(p).k() - (p === this.rk_1 ? this.mk_1.aq(p) : 0) | 0;
        var iterator = this.ok_1.j(p).g();
        var index = 0;
        while (iterator.h()) {
          var i = index;
          index = index + 1 | 0;
          var q = iterator.i();
          var tmp = q;
          // Inline function 'kotlin.math.max' call
          var b = q.m11_1 - dt * 3;
          tmp.m11_1 = Math.max(0.0, b);
          if (this.hf_1 < q.k11_1) {
            var s = coerceIn_0((this.hf_1 - q.j11_1) / (q.k11_1 - q.j11_1), 0.0, 1.0);
            var e = ease(s);
            var tmp0 = q.i11_1;
            // Inline function 'kotlin.math.min' call
            var b_0 = foot_0(this, p) - this.al_1 * (this.mk_1.jh_1 + 1.2);
            var high = Math.min(tmp0, b_0) - this.al_1 * 0.5;
            q.f11_1 = mixed(q.h11_1, xOf(this, p), e);
            q.g11_1 = s < 0.5 ? mixed(q.i11_1, high, ease(s * 2)) : mixed(high, yOf(this, p, q.o11_1), ease(s * 2 - 1));
          } else {
            if (q.p11_1) {
              q.p11_1 = false;
              q.m11_1 = 0.5;
              this.gf_1.ny(Cue_LAND_getInstance(), q.f11_1, q.g11_1, q.e11_1, i / this.mk_1.jh_1);
            }
            var tmp_0;
            if (i >= top) {
              var tmp_1 = this.al_1 * coerceAtLeast_0((this.mk_1.jh_1 - this.ok_1.j(p).k() | 0) + 0.75, 0.75);
              // Inline function 'kotlin.math.sin' call
              var x = this.hf_1 * 5;
              tmp_0 = tmp_1 + Math.sin(x) * this.al_1 * 0.06;
            } else {
              tmp_0 = 0.0;
            }
            var lift = tmp_0;
            // Inline function 'kotlin.math.exp' call
            var x_0 = -dt * 20;
            var e_0 = 1 - Math.exp(x_0);
            q.f11_1 = mixed(q.f11_1, xOf(this, p), e_0);
            q.g11_1 = mixed(q.g11_1, yOf(this, p, i) - lift, e_0);
          }
        }
      }
       while (inductionVariable <= last);
    $l$loop: while (true) {
      var tmp_2;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.qk_1.q()) {
        tmp_2 = this.qk_1.j(0).r9_1 <= this.hf_1;
      } else {
        tmp_2 = false;
      }
      if (!tmp_2) {
        break $l$loop;
      }
      var p_0 = this.qk_1.o2(0).s9_1;
      this.pk_1[p_0] = this.hf_1;
      var tmp0_0 = this.if_1;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = this.mk_1.gq(p_0);
      tmp0_0.f(element);
      this.gf_1.hy(Cue_PEG_getInstance(), xOf(this, p_0), yOf(this, p_0, 2), this.mk_1.gq(p_0));
    }
  };
  protoOf(Stand).zv = function (move, out) {
    var p = this.rk_1 === (move / 32 | 0) ? move % 32 | 0 : move / 32 | 0;
    out[0] = xOf(this, p);
    // Inline function 'kotlin.math.max' call
    var b = this.mk_1.lh_1.j(p).length - 1 | 0;
    var tmp$ret$0 = Math.max(0, b);
    out[1] = yOf(this, p, tmp$ret$0);
    out[2] = this.bl_1 * 1.7;
  };
  protoOf(Stand).yv = function (p) {
    var n = this.mk_1.ih_1.eq_1.k() + 1 | 0;
    var inductionVariable = 0;
    var last = (n - 1 | 0) / this.vk_1 | 0;
    if (inductionVariable <= last)
      do {
        var row = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0 = this.vk_1;
        // Inline function 'kotlin.math.min' call
        var b = n - imul(row, this.vk_1) | 0;
        var k = Math.min(tmp0, b);
        var w = k * this.wk_1 / 2;
        var y = foot_0(this, imul(row, this.vk_1)) + this.al_1 * 0.3;
        var x = xOf(this, imul(row, this.vk_1)) + (k - 1 | 0) * this.wk_1 / 2;
        p.ju(x, y + this.al_1 * 0.3, w, this.al_1 * 0.24, this.al_1 * 0.2, this.al_1 * 0.4, 0.35);
        p.ru(x, y, w, this.al_1 * 0.3, this.al_1 * 0.14, 13208405);
      }
       while (!(row === last));
    var inductionVariable_0 = 0;
    var last_0 = _get_count__iw3m8u(this);
    if (inductionVariable_0 < last_0)
      $l$loop: do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var x_0 = xOf(this, i);
        var y_0 = foot_0(this, i);
        if (i >= this.ok_1.k()) {
          this.py(p, x_0, y_0 - this.al_1 * 2.1, this.bl_1 * 1.5);
          continue $l$loop;
        }
        var tmp;
        if (this.tk_1 === i) {
          // Inline function 'kotlin.math.max' call
          var b_0 = 0.3 - this.hf_1 + this.sk_1;
          var tmp_0 = Math.max(0.0, b_0);
          // Inline function 'kotlin.math.sin' call
          var x_1 = this.hf_1 * 60;
          tmp = tmp_0 * Math.sin(x_1) * this.bl_1 * 0.4;
        } else {
          tmp = 0.0;
        }
        var shake = tmp;
        var h = this.al_1 * (this.mk_1.jh_1 + 0.8) / 2;
        p.ru(x_0 + shake, y_0 - h, this.bl_1 * 0.13, h, this.bl_1 * 0.13, 14922362);
        p.ru(x_0, y_0 + this.al_1 * 0.06, this.bl_1 * 0.92, this.al_1 * 0.17, this.al_1 * 0.16, 12089669);
        var good = this.pk_1[i] > -6.0 && this.mk_1.wm(i);
        if (good) {
          p.tu(x_0, y_0 - this.al_1 * this.mk_1.jh_1 / 2.0, this.bl_1 * 1.02, this.al_1 * (this.mk_1.jh_1 / 2.0 + 0.1), this.al_1 * 0.5, this.bl_1 * 0.16, 16769658, 0.35);
        }
      }
       while (inductionVariable_0 < last_0);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 1)
      do {
        var pass = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = 0;
        var last_1 = this.ok_1.k() - 1 | 0;
        if (inductionVariable_2 <= last_1)
          do {
            var i_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var iterator = this.ok_1.j(i_0).g();
            var index = 0;
            while (iterator.h()) {
              var j = index;
              index = index + 1 | 0;
              var q = iterator.i();
              if (this.hf_1 < q.k11_1 === (pass === 1)) {
                var s = 1 + 0.1 * q.m11_1;
                var c = q.l11_1 ? get_PALETTE()[q.e11_1] : 10722738;
                var tmp_1;
                if (this.tk_1 === i_0 && j >= (this.ok_1.j(i_0).k() - 1 | 0)) {
                  // Inline function 'kotlin.math.max' call
                  var b_1 = 0.3 - this.hf_1 + this.sk_1;
                  var tmp_2 = Math.max(0.0, b_1);
                  // Inline function 'kotlin.math.sin' call
                  var x_2 = this.hf_1 * 60;
                  tmp_1 = tmp_2 * Math.sin(x_2) * this.bl_1 * 0.4;
                } else {
                  tmp_1 = 0.0;
                }
                var dx = tmp_1;
                p.ju(q.f11_1 + dx, q.g11_1 + this.al_1 * 0.3, this.bl_1 * 0.8, this.al_1 * 0.3, this.al_1 * 0.3, this.al_1 * 0.25, 0.25);
                p.nu(q.f11_1 + dx, q.g11_1, this.al_1 * 0.5 * s, this.bl_1 * s, this.al_1 * 0.48, this.bl_1 * 0.2, 0.3 + j * 0.37, c, VOID, VOID, VOID, VOID, 3.141592653589793 / 2);
                if (!q.l11_1) {
                  p.av(12, q.f11_1 + dx, q.g11_1, this.al_1 * 0.56, 16777215);
                } else if (this.jf_1) {
                  p.av(15 + q.e11_1 | 0, q.f11_1 + dx, q.g11_1, this.al_1 * 0.52, 16777215);
                }
              }
            }
          }
           while (inductionVariable_2 <= last_1);
      }
       while (inductionVariable_1 <= 1);
    var inductionVariable_3 = 0;
    var last_2 = this.ok_1.k() - 1 | 0;
    if (inductionVariable_3 <= last_2)
      do {
        var i_1 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        if (this.mk_1.wm(i_1) && this.pk_1[i_1] > -6.0) {
          var s_0 = spring((this.hf_1 - this.pk_1[i_1]) / 0.3);
          p.iu(xOf(this, i_1), foot_0(this, i_1) - this.al_1 * (this.mk_1.jh_1 + 0.55), this.al_1 * 0.42 * s_0, this.al_1 * 0.42 * s_0, this.al_1 * 0.42, 4639831, 1.0, this.al_1 * 0.06, 16777215);
          p.av(30, xOf(this, i_1), foot_0(this, i_1) - this.al_1 * (this.mk_1.jh_1 + 0.55), this.al_1 * 0.5 * s_0, 16777215, 1.0, 0.3);
        }
      }
       while (inductionVariable_3 <= last_2);
    this.qy(p, this.nf_1 + (this.pf_1 - this.nf_1) * 0.04, this.pf_1 - (this.pf_1 - this.nf_1) * 0.04, this.cl_1, this.dl_1);
  };
  function get_window() {
    _init_properties_Main_kt__xi25uv();
    return window_0;
  }
  var window_0;
  function get_document() {
    _init_properties_Main_kt__xi25uv();
    return document_0;
  }
  var document_0;
  function get_soft() {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = soft$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('soft', 0, tmp, _get_soft_$ref_aaybzk(), null);
    return tmp0.o1();
  }
  var soft$delegate;
  function thing() {
    _init_properties_Main_kt__xi25uv();
    return {};
  }
  function density() {
    _init_properties_Main_kt__xi25uv();
    var tmp = get_window().devicePixelRatio;
    var tmp0 = numberToDouble(isNumber(tmp) ? tmp : THROW_CCE());
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = get_window().sharp;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = tmp0_elvis_lhs == null ? 2.0 : tmp0_elvis_lhs;
    return Math.min(tmp0, b);
  }
  function Ease() {
    this.r11_1 = 0;
    this.s11_1 = 0.0;
  }
  protoOf(Ease).t11 = function (dt) {
    if (get_document().hidden == true || dt > 3) {
      this.r11_1 = 0;
      this.s11_1 = 0.0;
      return Unit_instance;
    }
    this.r11_1 = this.r11_1 + 1 | 0;
    this.s11_1 = this.s11_1 + dt;
    if (this.r11_1 < 90 && this.s11_1 < 3)
      return Unit_instance;
    var slow = this.s11_1 / this.r11_1;
    var d = density();
    this.r11_1 = 0;
    this.s11_1 = 0.0;
    var tmp;
    if (d > 1 && slow > 0.021) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = d - 0.5;
      tmp = Math.max(1.0, b);
    } else if (d > 0.5 && slow > 0.034) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_0 = d - 0.25;
      tmp = Math.max(0.5, b_0);
    } else {
      return Unit_instance;
    }
    var to = tmp;
    get_window().sharp = to;
    get_window().dispatchEvent(new Event('resize'));
  };
  var Ease_instance;
  function Ease_getInstance() {
    return Ease_instance;
  }
  function api(g) {
    _init_properties_Main_kt__xi25uv();
    var o = thing();
    var s = g.ud_1;
    o.home = api$lambda(g);
    o.play = api$lambda_0(g);
    o.leave = api$lambda_1(g);
    o.calm = api$lambda_2(g);
    o.openPrice = 100;
    o.unlock = api$lambda_3(g);
    o.unlockPack = api$lambda_4(g);
    o.after = api$lambda_5(s);
    o.pack = api$lambda_6(s, g);
    o.retry = api$lambda_7(g);
    o.tool = api$lambda_8(g);
    o.dismiss = api$lambda_9(g);
    o.buy = api$lambda_10(g);
    o.buySpot = api$lambda_11(g);
    o.store = api$lambda_12(g);
    o.coins = api$lambda_13(g);
    o.give = api$lambda_14(g);
    o.spot = api$lambda_15(g);
    o.rescued = api$lambda_16(g);
    o.double = api$lambda_17(g);
    o.videos = api$lambda_18(g);
    o.mend = api$lambda_19(s, g);
    o.area = api$lambda_20(g);
    o.over = api$lambda_21(g);
    o.near = api$lambda_22(g);
    o.still = api$lambda_23(g);
    o.total = api$lambda_24(g);
    o.hard = api$lambda_25(g);
    o.dress = api$lambda_26(s, g);
    o.flag = api$lambda_27(s);
    o.setFlag = api$lambda_28(s, g);
    o.read = api$lambda_29(s, g);
    o.stars = api$lambda_30(s);
    o.takeGift = api$lambda_31(s, g);
    o.played = api$lambda_32(s, g);
    o.placeAt = api$lambda_33(g);
    o.spotAt = api$lambda_34(g);
    return o;
  }
  function Kept(box) {
    this.u11_1 = box;
  }
  protoOf(Kept).br = function (key) {
    // Inline function 'kotlin.js.unsafeCast' call
    return this.u11_1.get(key);
  };
  protoOf(Kept).cr = function (key, value) {
    this.u11_1.set(key, value);
  };
  function main() {
    _init_properties_Main_kt__xi25uv();
    var canvas = get_document().getElementById('stage');
    var gl = canvas.getContext('webgl2', get_soft() ? {alpha: false, antialias: false, depth: false} : {alpha: false, antialias: false, depth: false, powerPreference: 'high-performance'});
    if (gl == null) {
      get_document().body.classList.add('nogl');
      return Unit_instance;
    }
    get_window().PORTAL.ready.then(main$lambda(canvas, gl));
  }
  function load(canvas, gl) {
    _init_properties_Main_kt__xi25uv();
    var files = HashMap_init_$Create$();
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_entries();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = item.df_1 + '.bin';
      destination.f(tmp$ret$2);
    }
    var names = destination;
    var waiting = {_v: names.k() + 2 | 0};
    var sheet = new Image();
    var wool = new Image();
    var all = waiting._v;
    load$picture(waiting, all, canvas, gl, files, sheet, wool, sheet, 'glyphs.png', 5);
    load$picture(waiting, all, canvas, gl, files, sheet, wool, wool, 'wool.png', 5);
    var _iterator__ex2g4s_0 = names.g();
    while (_iterator__ex2g4s_0.h()) {
      var n = _iterator__ex2g4s_0.i();
      load$pull(files, waiting, all, canvas, gl, sheet, wool, n, 5);
    }
  }
  function run(canvas, gl, files, sheet, wool) {
    _init_properties_Main_kt__xi25uv();
    var game = {_v: null};
    var host = new run$host$1();
    var gpu = new WebGpu(gl, sheet, wool);
    var tmp = new Kept(get_window().PORTAL.box);
    game._v = new Game(tmp, run$lambda(files), gpu, host);
    var tmp_0;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_0 = game._v;
    }
    tmp_0.vd_1.tv();
    var tmp_1;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_1 = game._v;
    }
    var tmp_2 = tmp_1.vd_1;
    tmp_2.gg_1 = run$lambda_0(gpu, game);
    var tmp_3;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_3 = game._v;
    }
    tmp_3.vd_1.rv(false);
    if (get_soft())
      get_window().sharp = 0.5;
    var tmp_4;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_4 = game._v;
    }
    var tmp_5 = tmp_4.vd_1;
    tmp_5.ug_1 = run$lambda_1;
    var tmp_6;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_6 = game._v;
    }
    get_window().bdj = api(tmp_6);
    get_window().size = run$lambda_2(canvas, game);
    get_window().shot = run$lambda_3(game, canvas);
    run$fit(canvas, game);
    get_window().addEventListener('resize', run$lambda_4(canvas, game));
    var early = {_v: null};
    canvas.onpointerdown = run$lambda_5(early, canvas, game);
    canvas.onclick = run$lambda_6(early, canvas, game);
    var q = new URLSearchParams(location.search);
    // Inline function 'kotlin.js.unsafeCast' call
    var m = q.get('mode');
    if (!(m == null)) {
      var tmp_7;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_7 = game._v;
      }
      var tmp_8 = tmp_7;
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = m.toUpperCase();
      var tmp_9 = valueOf_0(tmp$ret$1);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp0_safe_receiver = q.get('level');
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toInt(tmp0_safe_receiver);
      var tmp_10 = tmp1_elvis_lhs == null ? 1 : tmp1_elvis_lhs;
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp2_elvis_lhs = q.get('acts');
      tmp_8.nm(tmp_9, tmp_10, tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs);
    } else if (get_window().ui != null)
      get_window().ui.start();
    else {
      var tmp_11;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_11 = game._v;
      }
      tmp_11.hm();
    }
    var tmp_12;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_12 = game._v;
    }
    var tmp_13 = tmp_12;
    // Inline function 'kotlin.js.unsafeCast' call
    tmp_13.se_1 = !(q.get('auto') == null);
    var tmp_14;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_14 = game._v;
    }
    get_window().game = tmp_14;
    get_window().step = run$lambda_7(game);
    var last = {_v: 0.0};
    get_window().play = run$lambda_8(game);
    get_window().auto = run$lambda_9(game);
    get_window().blind = run$lambda_10(game);
    get_window().brisk = run$lambda_11(game);
    get_window().requestAnimationFrame(run$loop$ref(last, game));
  }
  function soft$delegate$lambda() {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.js.unsafeCast' call
    return function () {
      try {
        var g = document.createElement('canvas').getContext('webgl2'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER));
        var l = g.getExtension('WEBGL_lose_context');
        if (l)
          l.loseContext();
        return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);
      } catch (e) {
        return false;
      }
    }();
  }
  function _get_soft_$ref_aaybzk() {
    return constructCallableReference(function () {
      return get_soft();
    }, 0, 0, 1);
  }
  function api$m(x) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = x.toUpperCase();
    return valueOf_0(tmp$ret$0);
  }
  function api$gift(x) {
    var tmp;
    if (x == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var t = thing();
      t.coins = x.yq_1;
      var tmp0_safe_receiver = x.zq_1;
      t.tool = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u1_1;
      t.count = x.ar_1;
      tmp = t;
    }
    return tmp;
  }
  function api$day(d) {
    var tmp;
    if (d == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var t = thing();
      t.days = d.yr_1;
      t.used = d.zr_1;
      t.ticket = d.as_1;
      t.prize = api$gift(d.bs_1);
      tmp = t;
    }
    return tmp;
  }
  function api$lambda($g) {
    return function (x) {
      var tmp;
      if (x == null) {
        $g.hm();
        tmp = Unit_instance;
      } else {
        $g.cm(api$m(x));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function api$lambda_0($g) {
    return function (x, n) {
      $g.jm(api$m(x), n);
      return Unit_instance;
    };
  }
  function api$lambda_1($g) {
    return function () {
      $g.dm();
      return Unit_instance;
    };
  }
  function api$lambda_2($g) {
    return function () {
      $g.tm();
      return Unit_instance;
    };
  }
  function api$lambda_3($g) {
    return function (x, n, price) {
      return $g.nn(api$m(x), n, price);
    };
  }
  function api$lambda_4($g) {
    return function (x, n) {
      return $g.qn(api$m(x), n);
    };
  }
  function api$lambda_5($s) {
    return function (x, n) {
      return $s.hr(api$m(x), n);
    };
  }
  function api$lambda_6($s, $g) {
    return function (x, n) {
      var tmp0_safe_receiver = $s.rn(api$m(x), n, $g.ef(api$m(x)));
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        var t = thing();
        t.from = tmp0_safe_receiver.sn_1;
        t.to = tmp0_safe_receiver.tn_1;
        t.price = tmp0_safe_receiver.un_1;
        tmp = t;
      }
      return tmp;
    };
  }
  function api$lambda_7($g) {
    return function () {
      $g.rm();
      return Unit_instance;
    };
  }
  function api$lambda_8($g) {
    return function (t) {
      $g.an(valueOf(t));
      return Unit_instance;
    };
  }
  function api$lambda_9($g) {
    return function () {
      $g.zm();
      return Unit_instance;
    };
  }
  function api$lambda_10($g) {
    return function (t) {
      return $g.fn(valueOf(t));
    };
  }
  function api$lambda_11($g) {
    return function () {
      return $g.en();
    };
  }
  function api$lambda_12($g) {
    return function () {
      $g.vj();
      return Unit_instance;
    };
  }
  function api$lambda_13($g) {
    return function (n) {
      $g.mn(n);
      return Unit_instance;
    };
  }
  function api$lambda_14($g) {
    return function (t) {
      $g.kn(valueOf(t));
      return Unit_instance;
    };
  }
  function api$lambda_15($g) {
    return function () {
      $g.dn();
      return Unit_instance;
    };
  }
  function api$lambda_16($g) {
    return function () {
      $g.sm();
      return Unit_instance;
    };
  }
  function api$lambda_17($g) {
    return function () {
      $g.ln();
      return Unit_instance;
    };
  }
  function api$lambda_18($g) {
    return function (on) {
      $g.vd_1.rv(on);
      return Unit_instance;
    };
  }
  function api$lambda_19($s, $g) {
    return function (today) {
      var r = api$day($s.xr(today));
      $g.wj();
      return r;
    };
  }
  function api$lambda_20($g) {
    return function (l, t, r, b) {
      var d = density();
      $g.vd_1.vv(l * d, t * d, r * d, b * d);
      return Unit_instance;
    };
  }
  function api$lambda_21($g) {
    return function (x, y) {
      var d = density();
      return $g.ym(x * d, y * d);
    };
  }
  function api$lambda_22($g) {
    return function (on) {
      $g.vd_1.bg_1 = on;
      return Unit_instance;
    };
  }
  function api$lambda_23($g) {
    return function (on) {
      $g.vd_1.cg_1 = on;
      return Unit_instance;
    };
  }
  function api$lambda_24($g) {
    return function (x) {
      return $g.ef(api$m(x));
    };
  }
  function api$lambda_25($g) {
    return function (x) {
      var k = api$m(x);
      var tmp = 0;
      var tmp_0 = $g.ef(k);
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = $g.nl(k, tmp_2 + 1 | 0);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function api$lambda_26($s, $g) {
    return function (scenery) {
      $s.am(scenery);
      $g.yl();
      return Unit_instance;
    };
  }
  function api$lambda_27($s) {
    return function (k, d) {
      return $s.wl(k, d);
    };
  }
  function api$lambda_28($s, $g) {
    return function (k, x) {
      $s.mr(k, false, x);
      $g.yl();
      return Unit_instance;
    };
  }
  function api$lambda_29($s, $g) {
    return function (today) {
      var t = thing();
      t.coins = $s.ol();
      // Inline function 'kotlin.collections.map' call
      var this_0 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        var tmp$ret$2 = $s.dr(item);
        destination.f(tmp$ret$2);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.open = copyToArray(destination);
      // Inline function 'kotlin.collections.map' call
      var this_1 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_0 = this_1.g();
      while (_iterator__ex2g4s_0.h()) {
        var item_0 = _iterator__ex2g4s_0.i();
        var tmp$ret$6 = $s.fr(item_0);
        destination_0.f(tmp$ret$6);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.front = copyToArray(destination_0);
      // Inline function 'kotlin.collections.map' call
      var this_2 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
      var _iterator__ex2g4s_1 = this_2.g();
      while (_iterator__ex2g4s_1.h()) {
        var item_1 = _iterator__ex2g4s_1.i();
        var tmp$ret$10 = $s.er(item_1);
        destination_1.f(tmp$ret$10);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.more = copyToArray(destination_1);
      // Inline function 'kotlin.collections.map' call
      var this_3 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
      var _iterator__ex2g4s_2 = this_3.g();
      while (_iterator__ex2g4s_2.h()) {
        var item_2 = _iterator__ex2g4s_2.i();
        var tmp$ret$14 = $s.ir(item_2);
        destination_2.f(tmp$ret$14);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.sums = copyToArray(destination_2);
      t.last = $s.im().df_1;
      var tmp0_safe_receiver = $g.om();
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        var r = thing();
        r.mode = tmp0_safe_receiver.r9_1.df_1;
        r.number = tmp0_safe_receiver.s9_1;
        tmp = r;
      }
      t.run = tmp;
      t.wins = $s.jr();
      t.scenery = $s.lr();
      // Inline function 'kotlin.collections.toTypedArray' call
      var this_4 = $s.fm();
      t.rows = copyToArray(this_4);
      var n = $s.ur(today);
      t.streak = n;
      t.done = $s.tr(today);
      t.tickets = $s.rr();
      t.goal = nextMilestone(n);
      t.goalPrize = api$gift(milestone(nextMilestone(n)));
      t.lost = $s.vr(today);
      t.giftReady = $s.pr(today);
      t.giftDay = $s.pr(today) ? $s.nr() : $s.or();
      // Inline function 'kotlin.collections.map' call
      var this_5 = get_GIFTS();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
      var _iterator__ex2g4s_3 = this_5.g();
      while (_iterator__ex2g4s_3.h()) {
        var item_3 = _iterator__ex2g4s_3.i();
        var tmp$ret$21 = api$gift(item_3);
        destination_3.f(tmp$ret$21);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.gifts = copyToArray(destination_3);
      return t;
    };
  }
  function api$lambda_30($s) {
    return function (x, n) {
      return $s.gr(api$m(x), n);
    };
  }
  function api$lambda_31($s, $g) {
    return function (today, times) {
      var r = api$gift($s.qr(today, times));
      $g.wj();
      return r;
    };
  }
  function api$lambda_32($s, $g) {
    return function (today) {
      var r = api$day($s.wr(today));
      var tmp;
      if (r != null) {
        $g.wj();
        tmp = Unit_instance;
      }
      return r;
    };
  }
  function api$lambda_33($g) {
    return function () {
      var tmp0_safe_receiver = $g.vd_1.cw();
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        var d = density();
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = [(tmp0_safe_receiver[0] - tmp0_safe_receiver[2] / 2) / d, (tmp0_safe_receiver[1] - tmp0_safe_receiver[2] / 2) / d, tmp0_safe_receiver[2] / d, tmp0_safe_receiver[2] / d];
      }
      return tmp;
    };
  }
  function api$lambda_34($g) {
    return function () {
      var tmp0_safe_receiver = $g.vd_1.bw();
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        var d = density();
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = [tmp0_safe_receiver[0] / d, tmp0_safe_receiver[1] / d];
      }
      return tmp;
    };
  }
  function main$lambda($canvas, $gl) {
    return function () {
      load($canvas, $gl);
      return Unit_instance;
    };
  }
  function load$picture$lambda($waiting, $all, $canvas, $gl, $files, $sheet, $wool) {
    return function () {
      load$ready($waiting, $all, $canvas, $gl, $files, $sheet, $wool);
      return Unit_instance;
    };
  }
  function load$picture$lambda$lambda($i, $n, $tries, $waiting, $all, $canvas, $gl, $files, $sheet, $wool) {
    return function () {
      load$picture($waiting, $all, $canvas, $gl, $files, $sheet, $wool, $i, $n, $tries - 1 | 0);
      return Unit_instance;
    };
  }
  function load$picture$lambda_0($tries, $i, $n, $waiting, $all, $canvas, $gl, $files, $sheet, $wool) {
    return function () {
      var tmp;
      if ($tries > 0) {
        get_window().setTimeout(load$picture$lambda$lambda($i, $n, $tries, $waiting, $all, $canvas, $gl, $files, $sheet, $wool), 1500);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function load$pull$lambda($n) {
    return function (r) {
      var tmp;
      if (r.ok != true) {
        throw IllegalStateException_init_$Create$_0($n);
      }
      return r.arrayBuffer();
    };
  }
  function load$pull$lambda_0($files, $n, $waiting, $all, $canvas, $gl, $sheet, $wool) {
    return function (b) {
      var tmp0 = $files;
      var tmp2 = $n;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.set' call
      var value = new Int8Array(b);
      tmp0.n3(tmp2, value);
      load$ready($waiting, $all, $canvas, $gl, $files, $sheet, $wool);
      return Unit_instance;
    };
  }
  function load$pull$lambda$lambda($n, $tries, $files, $waiting, $all, $canvas, $gl, $sheet, $wool) {
    return function () {
      load$pull($files, $waiting, $all, $canvas, $gl, $sheet, $wool, $n, $tries - 1 | 0);
      return Unit_instance;
    };
  }
  function load$pull$lambda_1($tries, $n, $files, $waiting, $all, $canvas, $gl, $sheet, $wool) {
    return function (_unused_var__etf5q3) {
      var tmp;
      if ($tries > 0) {
        get_window().setTimeout(load$pull$lambda$lambda($n, $tries, $files, $waiting, $all, $canvas, $gl, $sheet, $wool), 1500);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function load$ready(waiting, all, $canvas, $gl, files, sheet, wool) {
    waiting._v = waiting._v - 1 | 0;
    if (get_window().ui != null) {
      get_window().ui.progress((all - waiting._v | 0) / all);
    }
    if (waiting._v === 0) {
      run($canvas, $gl, files, sheet, wool);
    }
  }
  function load$picture(waiting, all, $canvas, $gl, files, sheet, wool, i, n, tries) {
    i.onload = load$picture$lambda(waiting, all, $canvas, $gl, files, sheet, wool);
    i.onerror = load$picture$lambda_0(tries, i, n, waiting, all, $canvas, $gl, files, sheet, wool);
    i.src = n;
  }
  function load$pull(files, waiting, all, $canvas, $gl, sheet, wool, n, tries) {
    get_window().fetch(n).then(load$pull$lambda(n)).then(load$pull$lambda_0(files, n, waiting, all, $canvas, $gl, sheet, wool)).catch(load$pull$lambda_1(tries, n, files, waiting, all, $canvas, $gl, sheet, wool));
  }
  function run$loop$ref($last, $game) {
    return constructCallableReference(function (p0) {
      run$loop($last, $game, p0);
      return Unit_instance;
    }, 1, 0, 2, 'loop', [$last, $game]);
  }
  function run$o$work$lambda($done, $job) {
    return function () {
      $done($job());
      return Unit_instance;
    };
  }
  function run$host$1() {
  }
  protoOf(run$host$1).wn = function (h) {
    get_window().hud = h.toString();
    var o = thing();
    o.phase = h.xn_1.u1_1;
    o.mode = h.yn_1.df_1;
    o.number = h.zn_1;
    o.hard = h.ao_1;
    o.coins = h.bo_1;
    // Inline function 'kotlin.collections.map' call
    var this_0 = h.co_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var t = thing();
      t.id = item.r9_1.u1_1;
      t.n = item.s9_1;
      t.price = item.r9_1.in_1;
      destination.f(t);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.tools = copyToArray(destination);
    o.done = h.do_1;
    o.total = h.eo_1;
    o.choosing = h.fo_1;
    var tmp0_safe_receiver = h.to_1;
    o.rescue = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u1_1;
    o.rescued = h.uo_1;
    o.thinking = h.go_1;
    var tmp1_safe_receiver = h.ho_1;
    o.offer = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.u1_1;
    var tmp2_safe_receiver = h.ho_1;
    o.offerPrice = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.in_1;
    o.offerSpot = h.io_1;
    o.spotPrice = h.jo_1;
    o.canSpot = h.ko_1;
    o.canUndo = h.lo_1;
    o.stars = h.mo_1;
    o.reward = h.no_1;
    o.doubled = h.oo_1;
    o.note = h.po_1.u1_1;
    o.noteValue = h.qo_1;
    o.noteId = h.ro_1;
    o.coach = h.so_1;
    if (get_window().ui != null) {
      get_window().ui.hud(o);
    }
  };
  protoOf(run$host$1).th = function (kind, color, value) {
    if (get_window().ui != null) {
      get_window().ui.cue(kind.u1_1, value);
    }
  };
  protoOf(run$host$1).fl = function (job, done) {
    get_window().setTimeout(run$o$work$lambda(done, job), 0);
  };
  function run$lambda($files) {
    return function (it) {
      return getValue($files, it);
    };
  }
  function run$lambda$lambda($gpu, $image, $game) {
    return function () {
      $gpu.e12($image);
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      var tmp_0 = tmp.vd_1;
      var tmp_1 = $image.naturalWidth;
      var tmp_2 = (!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE();
      var tmp_3 = $image.naturalHeight;
      tmp_0.sv(tmp_2, (!(tmp_3 == null) ? typeof tmp_3 === 'number' : false) ? tmp_3 : THROW_CCE());
      return Unit_instance;
    };
  }
  function run$lambda_0($gpu, $game) {
    return function (i) {
      var image = new Image();
      image.onload = run$lambda$lambda($gpu, image, $game);
      if (get_window().BACK != false)
        image.src = 'back/' + i + '.webp';
      return Unit_instance;
    };
  }
  function run$lambda_1(it) {
    _init_properties_Main_kt__xi25uv();
    get_window().pace = it;
    return Unit_instance;
  }
  function run$lambda_2($canvas, $game) {
    return function (w, h, z) {
      $canvas.width = w;
      $canvas.height = h;
      var tmp;
      if (z == null) {
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = [0.02, 0.09, 0.98, 0.86];
      } else {
        tmp = z;
      }
      var a = tmp;
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.vd_1.uv(w, h);
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.vd_1.vv(a[0] * w, a[1] * h, a[2] * w, a[3] * h);
      return Unit_instance;
    };
  }
  function run$lambda_3($game, $canvas) {
    return function (name) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.vd_1.wv(0.0);
      return new Promise(function (d) {
        $canvas.toBlob(function (b) {
          fetch('/shot/' + name, {method: 'POST', body: b}).then(function () {
            d(name);
          });
        });
      });
    };
  }
  function run$fit($canvas, game) {
    var d = density();
    var tmp = get_window().innerWidth;
    var w = numberToInt(numberToDouble(isNumber(tmp) ? tmp : THROW_CCE()) * d);
    var tmp_0 = get_window().innerHeight;
    var h = numberToInt(numberToDouble(isNumber(tmp_0) ? tmp_0 : THROW_CCE()) * d);
    $canvas.width = w;
    $canvas.height = h;
    if (get_window().ui == null) {
      var tmp_1;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = game._v;
      }
      tmp_1.vd_1.vv(w * 0.02, h * 0.09, w * 0.98, h * 0.86);
    }
    var tmp_2;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_2 = game._v;
    }
    tmp_2.vd_1.uv(w, h);
    if (get_window().ui != null) {
      get_window().ui.place();
    }
  }
  function run$lambda_4($canvas, $game) {
    return function () {
      run$fit($canvas, $game);
      return Unit_instance;
    };
  }
  function run$tap($canvas, game, x, y) {
    if (get_window().ui != null) {
      get_window().ui.wake();
    }
    var tmp = $canvas.width;
    var tmp_0 = numberToDouble(isNumber(tmp) ? tmp : THROW_CCE());
    var tmp_1 = get_window().innerWidth;
    var d = tmp_0 / numberToDouble(isNumber(tmp_1) ? tmp_1 : THROW_CCE());
    var tmp_2;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_2 = game._v;
    }
    tmp_2.um(x * d, y * d);
  }
  function run$lambda_5($early, $canvas, $game) {
    return function (e) {
      var tmp = e.clientX;
      var tmp_0 = numberToDouble(isNumber(tmp) ? tmp : THROW_CCE());
      var tmp_1 = e.clientY;
      var at = to(tmp_0, numberToDouble(isNumber(tmp_1) ? tmp_1 : THROW_CCE()));
      var tmp_2;
      if (get_window().PORTAL.held != true) {
        $early._v = null;
        run$tap($canvas, $game, at.r9_1, at.s9_1);
        tmp_2 = Unit_instance;
      } else {
        $early._v = at;
        tmp_2 = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda$lambda_0($at, $canvas, $game) {
    return function () {
      var tmp;
      if (get_window().PORTAL.held != true) {
        run$tap($canvas, $game, $at.r9_1, $at.s9_1);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_6($early, $canvas, $game) {
    return function (_unused_var__etf5q3) {
      var at = $early._v;
      $early._v = null;
      var tmp;
      if (!(at == null)) {
        get_window().setTimeout(run$lambda$lambda_0(at, $canvas, $game), 30);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_7($game) {
    return function (n, dt) {
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp;
          if ($game._v == null) {
            throwUninitializedPropertyAccessException('game');
          } else {
            tmp = $game._v;
          }
          tmp.vd_1.wv(dt);
        }
         while (inductionVariable < n);
      return Unit_instance;
    };
  }
  function run$loop(last, game, t) {
    get_window().requestAnimationFrame(run$loop$ref(last, game));
    if (get_window().PORTAL.held == true) {
      last._v = 0.0;
      return Unit_instance;
    }
    if (get_soft() && t - last._v < 80)
      return Unit_instance;
    var dt = last._v === 0.0 ? 1 / 60.0 : (t - last._v) / 1000;
    last._v = t;
    if (!get_soft()) {
      Ease_instance.t11(dt);
    }
    var tmp;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp = game._v;
    }
    tmp.vd_1.wv(dt);
  }
  function run$lambda_8($game) {
    return function (m, n) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      var tmp_0 = tmp;
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = m.toUpperCase();
      tmp_0.km(valueOf_0(tmp$ret$0), n);
      return Unit_instance;
    };
  }
  function run$lambda_9($game) {
    return function (on) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.se_1 = on;
      return Unit_instance;
    };
  }
  function run$lambda_10($game) {
    return function (on) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.we_1 = on;
      return Unit_instance;
    };
  }
  function run$lambda_11($game) {
    return function (t) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.ve_1 = t;
      return Unit_instance;
    };
  }
  var properties_initialized_Main_kt_gqj46d;
  function _init_properties_Main_kt__xi25uv() {
    if (!properties_initialized_Main_kt_gqj46d) {
      properties_initialized_Main_kt_gqj46d = true;
      window_0 = window;
      document_0 = document;
      soft$delegate = lazy(soft$delegate$lambda);
    }
  }
  function mainWrapper() {
    main();
  }
  function texture($this, image, small) {
    var t = $this.v11_1.createTexture();
    $this.v11_1.activeTexture($this.v11_1.TEXTURE0);
    $this.v11_1.bindTexture($this.v11_1.TEXTURE_2D, t);
    $this.v11_1.texImage2D($this.v11_1.TEXTURE_2D, 0, $this.v11_1.RGBA, $this.v11_1.RGBA, $this.v11_1.UNSIGNED_BYTE, image);
    if (small) {
      $this.v11_1.generateMipmap($this.v11_1.TEXTURE_2D);
    }
    $this.v11_1.texParameteri($this.v11_1.TEXTURE_2D, $this.v11_1.TEXTURE_MIN_FILTER, small ? $this.v11_1.LINEAR_MIPMAP_LINEAR : $this.v11_1.LINEAR);
    $this.v11_1.texParameteri($this.v11_1.TEXTURE_2D, $this.v11_1.TEXTURE_MAG_FILTER, $this.v11_1.LINEAR);
    $this.v11_1.texParameteri($this.v11_1.TEXTURE_2D, $this.v11_1.TEXTURE_WRAP_S, $this.v11_1.CLAMP_TO_EDGE);
    $this.v11_1.texParameteri($this.v11_1.TEXTURE_2D, $this.v11_1.TEXTURE_WRAP_T, $this.v11_1.CLAMP_TO_EDGE);
    return t;
  }
  function compile($this, type, src) {
    var s = $this.v11_1.createShader(type);
    $this.v11_1.shaderSource(s, src);
    $this.v11_1.compileShader(s);
    if (!$this.v11_1.getShaderParameter(s, $this.v11_1.COMPILE_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'shader: ' + $this.v11_1.getShaderInfoLog(s);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    return s;
  }
  function WebGpu(gl, glyphs, yarn) {
    this.v11_1 = gl;
    this.w11_1 = ArrayList_init_$Create$();
    this.x11_1 = ArrayList_init_$Create$();
    this.y11_1 = ArrayList_init_$Create$();
    this.z11_1 = this.v11_1.createBuffer();
    this.a12_1 = 0;
    this.b12_1 = texture(this, glyphs, true);
    this.c12_1 = texture(this, yarn, true);
    this.d12_1 = null;
  }
  protoOf(WebGpu).e12 = function (image) {
    if (this.d12_1 != null) {
      this.v11_1.deleteTexture(this.d12_1);
    }
    this.d12_1 = texture(this, image, true);
  };
  protoOf(WebGpu).ut = function (vs, fs) {
    var p = this.v11_1.createProgram();
    this.v11_1.attachShader(p, compile(this, this.v11_1.VERTEX_SHADER, vs));
    this.v11_1.attachShader(p, compile(this, this.v11_1.FRAGMENT_SHADER, fs));
    this.v11_1.linkProgram(p);
    if (!this.v11_1.getProgramParameter(p, this.v11_1.LINK_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'link: ' + this.v11_1.getProgramInfoLog(p);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.w11_1.f(p);
    return this.w11_1.k() - 1 | 0;
  };
  protoOf(WebGpu).bu = function (program) {
    this.v11_1.useProgram(this.w11_1.j(program));
  };
  protoOf(WebGpu).vt = function (program, name) {
    var tmp0_elvis_lhs = this.v11_1.getUniformLocation(this.w11_1.j(program), name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var u = tmp;
    this.x11_1.f(u);
    return this.x11_1.k() - 1 | 0;
  };
  protoOf(WebGpu).cu = function (u, x, y, z, w) {
    if (u >= 0) {
      this.v11_1.uniform4f(this.x11_1.j(u), x, y, z, w);
    }
  };
  protoOf(WebGpu).du = function (u, unit) {
    if (u >= 0) {
      this.v11_1.uniform1i(this.x11_1.j(u), unit);
    }
  };
  protoOf(WebGpu).wt = function () {
    var v = this.v11_1.createVertexArray();
    this.v11_1.bindVertexArray(v);
    var a = this.v11_1.createBuffer();
    this.v11_1.bindBuffer(this.v11_1.ARRAY_BUFFER, a);
    var tmp = this.v11_1.ARRAY_BUFFER;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$0 = new Float32Array([-1.0, -1.0, 1.0, -1.0, -1.0, 1.0, 1.0, 1.0]);
    this.v11_1.bufferData(tmp, tmp$ret$0, this.v11_1.STATIC_DRAW);
    this.v11_1.enableVertexAttribArray(0);
    this.v11_1.vertexAttribPointer(0, 2, this.v11_1.FLOAT, false, 0, 0);
    this.v11_1.bindBuffer(this.v11_1.ARRAY_BUFFER, this.z11_1);
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.v11_1.enableVertexAttribArray(4 + i | 0);
        this.v11_1.vertexAttribPointer(4 + i | 0, 4, this.v11_1.FLOAT, false, 64, imul(16, i));
        this.v11_1.vertexAttribDivisor(4 + i | 0, 1);
      }
       while (inductionVariable <= 3);
    this.v11_1.bindVertexArray(null);
    this.y11_1.f(v);
    return this.y11_1.k() - 1 | 0;
  };
  protoOf(WebGpu).au = function (data, floats) {
    this.v11_1.bindBuffer(this.v11_1.ARRAY_BUFFER, this.z11_1);
    if (imul(floats, 4) > this.a12_1)
      this.a12_1 = imul(floats, 6);
    this.v11_1.bufferData(this.v11_1.ARRAY_BUFFER, this.a12_1, this.v11_1.STREAM_DRAW);
    if (floats > 0) {
      this.v11_1.bufferSubData(this.v11_1.ARRAY_BUFFER, 0, data, 0, floats);
    }
  };
  protoOf(WebGpu).fu = function (mesh, count) {
    this.v11_1.bindVertexArray(this.y11_1.j(mesh));
    this.v11_1.drawArraysInstanced(this.v11_1.TRIANGLE_STRIP, 0, 4, count);
  };
  protoOf(WebGpu).zt = function (width, height, r, g, b) {
    this.v11_1.viewport(0, 0, width, height);
    this.v11_1.clearColor(r, g, b, 1.0);
    this.v11_1.clear(this.v11_1.COLOR_BUFFER_BIT);
    this.v11_1.enable(this.v11_1.BLEND);
    this.v11_1.blendFunc(this.v11_1.ONE, this.v11_1.ONE_MINUS_SRC_ALPHA);
  };
  protoOf(WebGpu).eu = function () {
    this.v11_1.activeTexture(this.v11_1.TEXTURE0);
    this.v11_1.bindTexture(this.v11_1.TEXTURE_2D, this.b12_1);
    this.v11_1.activeTexture(this.v11_1.TEXTURE1);
    var tmp = this.v11_1.TEXTURE_2D;
    var tmp0_elvis_lhs = this.d12_1;
    this.v11_1.bindTexture(tmp, tmp0_elvis_lhs == null ? this.b12_1 : tmp0_elvis_lhs);
    this.v11_1.activeTexture(this.v11_1.TEXTURE2);
    this.v11_1.bindTexture(this.v11_1.TEXTURE_2D, this.c12_1);
  };
  //region block: post-declaration
  protoOf(InternalHashMap).q4 = containsAllEntries;
  protoOf(ValueTimeMark).y9 = compareTo;
  protoOf(Spools).jd = hook$default;
  protoOf(Spools).kc = act$default;
  protoOf(Spools).ld = get_stuck;
  protoOf(Spools).md = saves;
  protoOf(Knots).kc = act$default;
  protoOf(Knots).jd = hook$default;
  protoOf(Knots).ld = get_stuck;
  protoOf(Knots).md = saves;
  protoOf(Knots).kd = shuffle;
  protoOf(Pegs).kc = act$default;
  protoOf(Pegs).id = hook;
  protoOf(Pegs).jd = hook$default;
  protoOf(Pegs).hd = pulls;
  protoOf(Pegs).md = saves;
  protoOf(Pegs).kd = shuffle;
  //endregion
  //region block: init
  Companion_instance_0 = new Companion_0();
  Unit_instance = new Unit();
  _stableSortingIsSupported = null;
  Companion_instance_3 = new Companion_3();
  DateNowTimeSource_instance = new DateNowTimeSource();
  Companion_instance_4 = new Companion_4();
  Companion_instance_5 = new Companion_5();
  Companion_instance_6 = new Companion_6();
  EmptyIterator_instance = new EmptyIterator();
  Companion_instance_9 = new Companion_9();
  Monotonic_instance = new Monotonic();
  UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
  Companion_instance_11 = new Companion_11();
  Curve_instance = new Curve();
  Companion_instance_12 = new Companion_12();
  Companion_instance_13 = new Companion_13();
  Pack_instance = new Pack();
  Companion_instance_14 = new Companion_14();
  Solver_instance = new Solver();
  Companion_instance_15 = new Companion_15();
  Companion_instance_16 = new Companion_16();
  Companion_instance_18 = new Companion_18();
  Companion_instance_19 = new Companion_19();
  Companion_instance_20 = new Companion_20();
  Companion_instance_21 = new Companion_21();
  Ease_instance = new Ease();
  //endregion
  mainWrapper();
  return _;
}));

