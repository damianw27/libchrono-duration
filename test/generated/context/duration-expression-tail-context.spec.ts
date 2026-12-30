import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DurationExpressionTailContext } from '$generated/context/duration-expression-tail-context';
import { DurationTermContext } from '$generated/context/duration-term-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

const parser = DurationGrammarUtils.getParser('10d + 1w');
const context = parser.durationExpression().durationExpressionTail(0);

describe('DurationExpressionTailContext', () => {
	describe('#constructor', () => {
		it('should construct context from parser rule', () => {
			expect(context).toBeInstanceOf(DurationExpressionTailContext);
		});
	});

	describe('#durationTerm', () => {
		it('should return expression tail term', () => {
			expect(context.durationTerm()).toBeInstanceOf(DurationTermContext);
			expect(context.durationTerm().getText()).toBe('1w');
		});
	});

	describe('#ADD', () => {
		it('should return add terminal', () => {
			expect(context.ADD()?.getText()).toBe('+');
		});
	});

	describe('#SUB', () => {
		it('should return undefined when subtraction terminal is absent', () => {
			expect(context.SUB()).toBeNull();
		});
	});

	describe('#ruleIndex', () => {
		it('should return expression tail rule index', () => {
			expect(context.ruleIndex).toBe(DurationParser.RULE_durationExpressionTail);
		});
	});

	describe('#enterRule', () => {
		it('should call listener enter callback when provided', () => {
			const listener = new DurationListener();
			listener.enterDurationExpressionTail = jest.fn();

			context.enterRule(listener);

			expect(listener.enterDurationExpressionTail).toHaveBeenCalledWith(context);
		});

		it('should allow listener without enter callback', () => {
			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call listener exit callback when provided', () => {
			const listener = new DurationListener();
			listener.exitDurationExpressionTail = jest.fn();

			context.exitRule(listener);

			expect(listener.exitDurationExpressionTail).toHaveBeenCalledWith(context);
		});

		it('should allow listener without exit callback', () => {
			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#accept', () => {
		it('should call visitor method when provided', () => {
			const visitor = new DurationVisitor<string>();
			visitor.visitDurationExpressionTail = jest.fn(() => 'expression tail');

			expect(context.accept(visitor)).toBe('expression tail');
			expect(visitor.visitDurationExpressionTail).toHaveBeenCalledWith(context);
		});

		it('should visit children when visitor method is absent', () => {
			expect(context.accept(new DurationVisitor<string>())).toBeDefined();
		});
	});
});
