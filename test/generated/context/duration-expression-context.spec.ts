import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DurationExpressionContext } from '$generated/context/duration-expression-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

const parser = DurationGrammarUtils.getParser('10d + 1w');
const context = parser.durationExpression();

describe('DurationExpressionContext', () => {
	describe('#constructor', () => {
		it('should construct context from parser rule', () => {
			expect(context).toBeInstanceOf(DurationExpressionContext);
		});
	});

	describe('#durationTerm', () => {
		it('should return first duration term', () => {
			expect(context.durationTerm().getText()).toBe('10d');
		});
	});

	describe('#durationExpressionTail_list', () => {
		it('should return all expression tails', () => {
			expect(context.durationExpressionTail_list()).toHaveLength(1);
		});
	});

	describe('#durationExpressionTail', () => {
		it('should return indexed expression tail', () => {
			expect(context.durationExpressionTail(0).getText()).toBe('+1w');
		});
	});

	describe('#ruleIndex', () => {
		it('should return duration expression rule index', () => {
			expect(context.ruleIndex).toBe(DurationParser.RULE_durationExpression);
		});
	});

	describe('#enterRule', () => {
		it('should call listener enter callback when provided', () => {
			const listener = new DurationListener();
			listener.enterDurationExpression = jest.fn();

			context.enterRule(listener);

			expect(listener.enterDurationExpression).toHaveBeenCalledWith(context);
		});

		it('should allow listener without enter callback', () => {
			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call listener exit callback when provided', () => {
			const listener = new DurationListener();
			listener.exitDurationExpression = jest.fn();

			context.exitRule(listener);

			expect(listener.exitDurationExpression).toHaveBeenCalledWith(context);
		});

		it('should allow listener without exit callback', () => {
			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#accept', () => {
		it('should call visitor method when provided', () => {
			const visitor = new DurationVisitor<string>();
			visitor.visitDurationExpression = jest.fn(() => 'expression');

			expect(context.accept(visitor)).toBe('expression');
			expect(visitor.visitDurationExpression).toHaveBeenCalledWith(context);
		});

		it('should visit children when visitor method is absent', () => {
			const visitor = new DurationVisitor<string>();

			expect(context.accept(visitor)).toBeDefined();
		});
	});
});
