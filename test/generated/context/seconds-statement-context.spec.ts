import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { SecondsStatementContext } from '$generated/context/seconds-statement-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

describe('SecondsStatementContext', () => {
	describe('#constructor', () => {
		it('should create a context from a valid second statement', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();

			expect(context).toBeInstanceOf(SecondsStatementContext);
		});
	});

	describe('#ruleIndex', () => {
		it('should return the seconds statement rule index', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();

			expect(context.ruleIndex).toBe(DurationParser.RULE_secondsStatement);
		});
	});

	describe('#enterRule', () => {
		it('should call the seconds listener when present', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();
			const listener = new DurationListener();
			listener.enterSecondsStatement = jest.fn();

			context.enterRule(listener);

			expect(listener.enterSecondsStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no seconds handler', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();

			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call the seconds listener when present', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();
			const listener = new DurationListener();
			listener.exitSecondsStatement = jest.fn();

			context.exitRule(listener);

			expect(listener.exitSecondsStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no seconds handler', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();

			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#NUMBER', () => {
		it('should return the numeric token', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();

			expect(context.NUMBER().getText()).toBe('10');
		});
	});

	describe('#SECOND', () => {
		it('should return the second token', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();

			expect(context.SECOND().getText()).toBe('s');
		});
	});

	describe('#accept', () => {
		it('should call the seconds visitor when present', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitSecondsStatement = jest.fn(() => 'seconds');

			expect(context.accept(visitor)).toBe('seconds');
			expect(visitor.visitSecondsStatement).toHaveBeenCalledWith(context);
		});

		it('should visit children when no seconds visitor is present', () => {
			const context = DurationGrammarUtils.getParser('10s').secondsStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitChildren = jest.fn(() => 'children');

			expect(context.accept(visitor)).toBe('children');
			expect(visitor.visitChildren).toHaveBeenCalledWith(context);
		});
	});
});
