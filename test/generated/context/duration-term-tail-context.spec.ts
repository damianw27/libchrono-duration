import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DurationTermTailContext } from '$generated/context/duration-term-tail-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

const parser = DurationGrammarUtils.getParser('10d * 2');
const context = parser.durationExpression().durationTerm().durationTermTail(0);

describe('DurationTermTailContext', () => {
	describe('#constructor', () => {
		it('should construct context from parser rule', () => {
			expect(context).toBeInstanceOf(DurationTermTailContext);
		});
	});

	describe('#valueStatement', () => {
		it('should return value statement', () => {
			expect(context.valueStatement().getText()).toBe('2');
		});
	});

	describe('#MUL', () => {
		it('should return multiply terminal', () => {
			expect(context.MUL()?.getText()).toBe('*');
		});
	});

	describe('#DIV', () => {
		it('should return undefined when divide terminal is absent', () => {
			expect(context.DIV()).toBeNull();
		});
	});

	describe('#ruleIndex', () => {
		it('should return term tail rule index', () => {
			expect(context.ruleIndex).toBe(DurationParser.RULE_durationTermTail);
		});
	});

	describe('#enterRule', () => {
		it('should call listener enter callback when provided', () => {
			const listener = new DurationListener();
			listener.enterDurationTermTail = jest.fn();

			context.enterRule(listener);

			expect(listener.enterDurationTermTail).toHaveBeenCalledWith(context);
		});

		it('should allow listener without enter callback', () => {
			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call listener exit callback when provided', () => {
			const listener = new DurationListener();
			listener.exitDurationTermTail = jest.fn();

			context.exitRule(listener);

			expect(listener.exitDurationTermTail).toHaveBeenCalledWith(context);
		});

		it('should allow listener without exit callback', () => {
			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#accept', () => {
		it('should call visitor method when provided', () => {
			const visitor = new DurationVisitor<string>();
			visitor.visitDurationTermTail = jest.fn(() => 'term tail');

			expect(context.accept(visitor)).toBe('term tail');
			expect(visitor.visitDurationTermTail).toHaveBeenCalledWith(context);
		});

		it('should visit children when visitor method is absent', () => {
			expect(context.accept(new DurationVisitor<string>())).toBeDefined();
		});
	});
});
