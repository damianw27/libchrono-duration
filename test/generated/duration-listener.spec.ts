import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DurationListener } from '$generated/duration-listener';

describe('DurationListener', () => {
	describe('#parseDuration', () => {
		it('should dispatch enter and exit callbacks with parser contexts', () => {
			const listener = new DurationListener();
			const callbacks = {
				enterParseDuration: jest.fn(),
				exitParseDuration: jest.fn(),
				enterDurationExpression: jest.fn(),
				exitDurationExpression: jest.fn(),
				enterDurationExpressionTail: jest.fn(),
				exitDurationExpressionTail: jest.fn(),
				enterDurationTerm: jest.fn(),
				exitDurationTerm: jest.fn(),
				enterDurationTermTail: jest.fn(),
				exitDurationTermTail: jest.fn(),
				enterDurationFactor: jest.fn(),
				exitDurationFactor: jest.fn(),
				enterDurationStatement: jest.fn(),
				exitDurationStatement: jest.fn(),
				enterWeeksStatement: jest.fn(),
				exitWeeksStatement: jest.fn(),
				enterDaysStatement: jest.fn(),
				exitDaysStatement: jest.fn(),
				enterHoursStatement: jest.fn(),
				exitHoursStatement: jest.fn(),
				enterMinutesStatement: jest.fn(),
				exitMinutesStatement: jest.fn(),
				enterSecondsStatement: jest.fn(),
				exitSecondsStatement: jest.fn(),
				enterMillisecondsStatement: jest.fn(),
				exitMillisecondsStatement: jest.fn(),
				enterValueStatement: jest.fn(),
				exitValueStatement: jest.fn(),
			};
			Object.assign(listener, callbacks);
			const statementParser = DurationGrammarUtils.getParser(
				'1w 1d 3h 1m 1s 1ms',
			);
			statementParser.addParseListener(listener);

			statementParser.parseDuration();

			const expressionParser = DurationGrammarUtils.getParser('3h+2h*4');
			expressionParser.addParseListener(listener);

			expressionParser.parseDuration();

			for (const callback of Object.values(callbacks)) {
				expect(callback).toHaveBeenCalled();
				expect(callback.mock.calls[0]?.[0].getText()).not.toBe('');
			}

			expect(callbacks.enterHoursStatement.mock.calls[0]?.[0].getText()).toBe(
				'3h',
			);
			expect(callbacks.exitHoursStatement.mock.calls[0]?.[0].getText()).toBe(
				'3h',
			);
		});
	});
});
