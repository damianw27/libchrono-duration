import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { ParseDurationContext } from '$generated/context/parse-duration-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

const parser = DurationGrammarUtils.getParser('10d + 1w');
const context = parser.parseDuration();

describe('ParseDurationContext', () => {
	describe('#constructor', () => {
		it('should construct context from parser rule', () => {
			expect(context).toBeInstanceOf(ParseDurationContext);
		});
	});

	describe('#durationStatement', () => {
		it('should return undefined for expression input', () => {
			expect(context.durationStatement()).toBeNull();
		});
	});

	describe('#durationExpression', () => {
		it('should return expression input', () => {
			expect(context.durationExpression().getText()).toBe('10d+1w');
		});
	});

	describe('#EOF', () => {
		it('should return end-of-file terminal', () => {
			expect(context.EOF()?.getText()).toBe('<EOF>');
		});
	});

	describe('#ruleIndex', () => {
		it('should return parse duration rule index', () => {
			expect(context.ruleIndex).toBe(DurationParser.RULE_parseDuration);
		});
	});

	describe('#enterRule', () => {
		it('should call listener enter callback when provided', () => {
			const listener = new DurationListener();
			listener.enterParseDuration = jest.fn();

			context.enterRule(listener);

			expect(listener.enterParseDuration).toHaveBeenCalledWith(context);
		});

		it('should allow listener without enter callback', () => {
			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call listener exit callback when provided', () => {
			const listener = new DurationListener();
			listener.exitParseDuration = jest.fn();

			context.exitRule(listener);

			expect(listener.exitParseDuration).toHaveBeenCalledWith(context);
		});

		it('should allow listener without exit callback', () => {
			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#accept', () => {
		it('should call visitor method when provided', () => {
			const visitor = new DurationVisitor<string>();
			visitor.visitParseDuration = jest.fn(() => 'parse duration');

			expect(context.accept(visitor)).toBe('parse duration');
			expect(visitor.visitParseDuration).toHaveBeenCalledWith(context);
		});

		it('should visit children when visitor method is absent', () => {
			expect(context.accept(new DurationVisitor<string>())).toBeDefined();
		});
	});
});
