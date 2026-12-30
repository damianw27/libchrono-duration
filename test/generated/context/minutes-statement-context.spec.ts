import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { MinutesStatementContext } from '$generated/context/minutes-statement-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

describe('MinutesStatementContext', () => {
	describe('#constructor', () => {
		it('should create a context from a valid minute statement', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();

			expect(context).toBeInstanceOf(MinutesStatementContext);
		});
	});

	describe('#ruleIndex', () => {
		it('should return the minutes statement rule index', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();

			expect(context.ruleIndex).toBe(DurationParser.RULE_minutesStatement);
		});
	});

	describe('#enterRule', () => {
		it('should call the minutes listener when present', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();
			const listener = new DurationListener();
			listener.enterMinutesStatement = jest.fn();

			context.enterRule(listener);

			expect(listener.enterMinutesStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no minutes handler', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();

			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call the minutes listener when present', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();
			const listener = new DurationListener();
			listener.exitMinutesStatement = jest.fn();

			context.exitRule(listener);

			expect(listener.exitMinutesStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no minutes handler', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();

			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#NUMBER', () => {
		it('should return the numeric token', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();

			expect(context.NUMBER().getText()).toBe('10');
		});
	});

	describe('#MINUTE', () => {
		it('should return the minute token', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();

			expect(context.MINUTE().getText()).toBe('m');
		});
	});

	describe('#accept', () => {
		it('should call the minutes visitor when present', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitMinutesStatement = jest.fn(() => 'minutes');

			expect(context.accept(visitor)).toBe('minutes');
			expect(visitor.visitMinutesStatement).toHaveBeenCalledWith(context);
		});

		it('should visit children when no minutes visitor is present', () => {
			const context = DurationGrammarUtils.getParser('10m').minutesStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitChildren = jest.fn(() => 'children');

			expect(context.accept(visitor)).toBe('children');
			expect(visitor.visitChildren).toHaveBeenCalledWith(context);
		});
	});
});
