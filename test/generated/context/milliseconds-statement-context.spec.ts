import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { MillisecondsStatementContext } from '$generated/context/milliseconds-statement-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

describe('MillisecondsStatementContext', () => {
	describe('#constructor', () => {
		it('should create a context from a valid milliseconds statement', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();

			expect(context).toBeInstanceOf(MillisecondsStatementContext);
		});
	});

	describe('#ruleIndex', () => {
		it('should return the milliseconds statement rule index', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();

			expect(context.ruleIndex).toBe(DurationParser.RULE_millisecondsStatement);
		});
	});

	describe('#enterRule', () => {
		it('should call the milliseconds listener when present', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();
			const listener = new DurationListener();
			listener.enterMillisecondsStatement = jest.fn();

			context.enterRule(listener);

			expect(listener.enterMillisecondsStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no milliseconds handler', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();

			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call the milliseconds listener when present', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();
			const listener = new DurationListener();
			listener.exitMillisecondsStatement = jest.fn();

			context.exitRule(listener);

			expect(listener.exitMillisecondsStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no milliseconds handler', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();

			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#NUMBER', () => {
		it('should return the numeric token', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();

			expect(context.NUMBER().getText()).toBe('10');
		});
	});

	describe('#MILLISECONDS', () => {
		it('should return the milliseconds token', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();

			expect(context.MILLISECONDS().getText()).toBe('ms');
		});
	});

	describe('#accept', () => {
		it('should call the milliseconds visitor when present', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitMillisecondsStatement = jest.fn(() => 'milliseconds');

			expect(context.accept(visitor)).toBe('milliseconds');
			expect(visitor.visitMillisecondsStatement).toHaveBeenCalledWith(context);
		});

		it('should visit children when no milliseconds visitor is present', () => {
			const context = DurationGrammarUtils.getParser('10ms').millisecondsStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitChildren = jest.fn(() => 'children');

			expect(context.accept(visitor)).toBe('children');
			expect(visitor.visitChildren).toHaveBeenCalledWith(context);
		});
	});
});
