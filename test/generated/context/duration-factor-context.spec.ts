import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DurationFactorContext } from '$generated/context/duration-factor-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

const parser = DurationGrammarUtils.getParser('(10d + 1w)');
const context = parser.durationExpression().durationTerm().durationFactor();

describe('DurationFactorContext', () => {
	describe('#constructor', () => {
		it('should construct context from parser rule', () => {
			expect(context).toBeInstanceOf(DurationFactorContext);
		});
	});

	describe('#durationStatement', () => {
		it('should return undefined for parenthesized expression', () => {
			expect(context.durationStatement()).toBeNull();
		});
	});

	describe('#durationExpression', () => {
		it('should return parenthesized expression', () => {
			expect(context.durationExpression().getText()).toBe('10d+1w');
		});
	});

	describe('#LP', () => {
		it('should return left parenthesis terminal', () => {
			expect(context.LP()?.getText()).toBe('(');
		});
	});

	describe('#RP', () => {
		it('should return right parenthesis terminal', () => {
			expect(context.RP()?.getText()).toBe(')');
		});
	});

	describe('#ruleIndex', () => {
		it('should return factor rule index', () => {
			expect(context.ruleIndex).toBe(DurationParser.RULE_durationFactor);
		});
	});

	describe('#enterRule', () => {
		it('should call listener enter callback when provided', () => {
			const listener = new DurationListener();
			listener.enterDurationFactor = jest.fn();

			context.enterRule(listener);

			expect(listener.enterDurationFactor).toHaveBeenCalledWith(context);
		});

		it('should allow listener without enter callback', () => {
			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call listener exit callback when provided', () => {
			const listener = new DurationListener();
			listener.exitDurationFactor = jest.fn();

			context.exitRule(listener);

			expect(listener.exitDurationFactor).toHaveBeenCalledWith(context);
		});

		it('should allow listener without exit callback', () => {
			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#accept', () => {
		it('should call visitor method when provided', () => {
			const visitor = new DurationVisitor<string>();
			visitor.visitDurationFactor = jest.fn(() => 'factor');

			expect(context.accept(visitor)).toBe('factor');
			expect(visitor.visitDurationFactor).toHaveBeenCalledWith(context);
		});

		it('should visit children when visitor method is absent', () => {
			expect(context.accept(new DurationVisitor<string>())).toBeDefined();
		});
	});
});
